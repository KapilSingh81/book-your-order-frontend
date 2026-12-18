import { HttpBackend, HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, firstValueFrom, from, switchMap, throwError } from 'rxjs';
import { enviornment } from '../../../../../enviornment/enviornment';
import { API_CONSTANT } from '../../CONSTANT/API_CONSTANT';

export const TOKEN_KEY = 'byo-token';
export const REFRESH_TOKEN_KEY = 'byo-refresh-token';
export const USER_KEY = 'byo-user';

let redirecting = false;
let refreshInFlight: Promise<string | null> | null = null;

interface RefreshApiResp {
  data?: {
    token?: string;
    refresh_token?: string;
    user?: {
      pk_staff_id: number;
      staff_name: string;
      email: string;
      role: string;
      fk_hotel_id: number | null;
      hotel: { hotel_name: string; hotel_slug: string } | null;
    };
  };
}

export async function runTokenRefresh(backend: HttpBackend): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    let rt = '';
    try { rt = localStorage.getItem(REFRESH_TOKEN_KEY) ?? ''; } catch { /* ignore */ }
    if (!rt) return null;
    try {
      const http = new HttpClient(backend);
      const res = await firstValueFrom(
        http.post<RefreshApiResp>(`${enviornment.baseUrl}${API_CONSTANT.refresh}`, { refresh_token: rt }),
      );
      const d = res?.data;
      if (!d?.token) return null;
      try {
        localStorage.setItem(TOKEN_KEY, d.token);
        if (d.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, d.refresh_token);
      } catch { /* ignore */ }
      return d.token;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();
  return refreshInFlight;
}

const clearAuthAndRedirect = (router: Router): void => {
  if (redirecting) return;
  redirecting = true;
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch { /* ignore */ }
  router.navigate(['/staff/login']).finally(() => { redirecting = false; });
};

/**
 * Staff ke har API call me JWT lagata hai. 1-hour access token expire ho to refresh_token se auto-rotate karta hai.
 * 1-day session khatam hone par (refresh fail) session saaf karke login page par bhejta hai.
 */
export const HttpInterceptorService: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const backend = inject(HttpBackend);
  const isApi = req.url.startsWith(enviornment.baseUrl);
  const isPublic = req.url.startsWith(`${enviornment.baseUrl}public/`);
  const isAuthPublic = /\/auth\/(login|register-hotel|refresh|forgot-password|reset-password)$/.test(req.url);

  let token: string | null = null;
  try { token = localStorage.getItem(TOKEN_KEY); } catch { /* storage blocked */ }

  if (isApi && !isPublic && !isAuthPublic && token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && isApi && !isPublic && !isAuthPublic) {
        return from(runTokenRefresh(backend)).pipe(
          switchMap((newToken) => {
            if (newToken) {
              return next(req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }));
            }
            if (token) clearAuthAndRedirect(router);
            return throwError(() => error);
          }),
        );
      }
      return throwError(() => error);
    }),
  );
};
