import { HttpBackend, HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, catchError, firstValueFrom, from, switchMap, throwError } from 'rxjs';
import { enviornment } from '../../../../../enviornment/enviornment';
import { API_CONSTANT } from '../../CONSTANT/API_CONSTANT';

export const TOKEN_KEY = 'byo-token';
export const REFRESH_TOKEN_KEY = 'byo-refresh-token';
export const USER_KEY = 'byo-user';

export interface RawStaffUser {
  pk_staff_id: number;
  staff_name: string;
  email: string;
  role: string;
  fk_hotel_id: number | null;
  hotel: { hotel_name: string; hotel_slug: string } | null;
}

interface RefreshApiResp {
  data?: { token?: string; refresh_token?: string; user?: RawStaffUser };
}

/**
 * Result of a refresh attempt:
 *  - ok:      new (or already-renewed-by-another-tab) access token
 *  - auth:    server rejected the session (400/401/403) -> must log in again
 *  - network: offline / 5xx / timeout -> keep the session, try again later
 */
export type RefreshOutcome =
  | { status: 'ok'; token: string; user?: RawStaffUser }
  | { status: 'auth' }
  | { status: 'network' };

/**
 * Shared auth state bus. The interceptor and StaffSession both listen / emit here so the
 * user signal, refresh timer and stored tokens never drift apart.
 */
export type AuthEvent = { type: 'refreshed'; token: string; user?: RawStaffUser } | { type: 'cleared' };
export const authEvents = new Subject<AuthEvent>();

let redirecting = false;
let refreshInFlight: Promise<RefreshOutcome> | null = null;

const readStorage = (key: string): string => {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
};

/** JWT `exp` in ms (null if not a JWT) */
export function readTokenExpMs(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload?.exp === 'number' ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

/** A session is a real auth failure only when the server says so; network/5xx are temporary */
export const isAuthFailureStatus = (status: number | undefined): boolean => status === 401 || status === 403;

/** Margin: a stored token that is valid for at least this long counts as "fresh" (another tab already renewed it) */
const FRESH_MS = 3 * 60_000;

/**
 * The ONE place that refreshes the access token. Concurrent callers (interceptor 401s, StaffSession timer)
 * share the same in-flight promise.
 * @param failedToken the token that just got a 401. If storage already holds a different token, another
 *                    tab/request renewed it and we just reuse it.
 * @param onlyIfStale (timer path) skip the network call if the stored token is still fresh.
 */
export async function runTokenRefresh(
  backend: HttpBackend,
  opts: { failedToken?: string; onlyIfStale?: boolean } = {},
): Promise<RefreshOutcome> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async (): Promise<RefreshOutcome> => {
    const current = readStorage(TOKEN_KEY);
    if (current) {
      if (opts.failedToken !== undefined && current !== opts.failedToken) return { status: 'ok', token: current };
      const exp = readTokenExpMs(current);
      if (opts.onlyIfStale && exp && exp - Date.now() > FRESH_MS) return { status: 'ok', token: current };
    }
    const rt = readStorage(REFRESH_TOKEN_KEY);
    if (!rt) return { status: 'auth' };
    try {
      const http = new HttpClient(backend);
      const res = await firstValueFrom(
        http.post<RefreshApiResp>(`${enviornment.baseUrl}${API_CONSTANT.refresh}`, { refresh_token: rt }),
      );
      const d = res?.data;
      if (!d?.token) return { status: 'network' };
      try {
        localStorage.setItem(TOKEN_KEY, d.token);
        if (d.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, d.refresh_token);
      } catch { /* ignore */ }
      authEvents.next({ type: 'refreshed', token: d.token, user: d.user });
      return { status: 'ok', token: d.token, user: d.user };
    } catch (e) {
      const status = e instanceof HttpErrorResponse ? e.status : 0;
      // 400 = missing/invalid refresh token on /auth/refresh
      if (isAuthFailureStatus(status) || status === 400) return { status: 'auth' };
      return { status: 'network' };
    } finally {
      refreshInFlight = null;
    }
  })();
  return refreshInFlight;
}

/** Wipe tokens and tell everyone (StaffSession resets its signal + timer, push gets unsubscribed). */
export function clearStoredAuth(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch { /* ignore */ }
  authEvents.next({ type: 'cleared' });
}

const clearAuthAndRedirect = (router: Router): void => {
  if (redirecting) return;
  redirecting = true;
  clearStoredAuth();
  router.navigate(['/staff/login']).finally(() => { redirecting = false; });
};

/**
 * Staff ke har API call me JWT lagata hai. 1-hour access token expire ho to refresh_token se auto-rotate karta hai.
 * 1-day session khatam hone par (refresh 401) session saaf karke login page par bhejta hai.
 * Network error par session nahi hatata.
 */
export const HttpInterceptorService: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const backend = inject(HttpBackend);
  const isApi = req.url.startsWith(enviornment.baseUrl);
  const isPublic = req.url.startsWith(`${enviornment.baseUrl}public/`);
  const isAuthPublic = /\/auth\/(login|register-hotel|refresh|forgot-password|reset-password)$/.test(req.url);

  const token = readStorage(TOKEN_KEY) || null;

  if (isApi && !isPublic && !isAuthPublic && token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && isApi && !isPublic && !isAuthPublic) {
        const hadSession = !!token || !!readStorage(REFRESH_TOKEN_KEY);
        return from(runTokenRefresh(backend, { failedToken: token ?? '' })).pipe(
          switchMap((r) => {
            if (r.status === 'ok') {
              return next(req.clone({ setHeaders: { Authorization: `Bearer ${r.token}` } }));
            }
            // only a real auth rejection logs out; 'network' keeps the session (request just fails)
            if (r.status === 'auth' && hadSession) clearAuthAndRedirect(router);
            return throwError(() => error);
          }),
        );
      }
      return throwError(() => error);
    }),
  );
};
