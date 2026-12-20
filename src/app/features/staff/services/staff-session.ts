import { Injectable, computed, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loadJson, saveJson } from '../../customer/services/local-store';
import { HttpBackend } from '@angular/common/http';
import { ApiError, HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../shared/CONSTANT/API_CONSTANT';
import {
  REFRESH_TOKEN_KEY,
  TOKEN_KEY,
  USER_KEY,
  authEvents,
  clearStoredAuth,
  isAuthFailureStatus,
  readTokenExpMs,
  runTokenRefresh,
} from '../../shared/services/interceptors/http.interceptor';
import { StaffNotifyService } from './staff-notify.service';

export type StaffRole = 'super_admin' | 'counter' | 'kitchen' | 'admin';

export interface StaffUser {
  id: number;
  role: StaffRole;
  name: string;
  email: string;
  hotelId: number | null;
  hotelSlug: string;
  hotelName: string;
}

interface LoginData {
  token: string;
  refresh_token?: string;
  user: {
    pk_staff_id: number;
    staff_name: string;
    email: string;
    role: string;
    fk_hotel_id: number | null;
    hotel: { hotel_name: string; hotel_slug: string } | null;
  };
}

const toRole = (r: string): StaffRole =>
  r === 'super_admin' ? 'super_admin' : r === 'owner' ? 'admin' : r === 'kitchen' ? 'kitchen' : 'counter';

const toUser = (u: LoginData['user']): StaffUser => ({
  id: u.pk_staff_id,
  role: toRole(u.role),
  name: u.staff_name,
  email: u.email,
  hotelId: u.fk_hotel_id,
  hotelSlug: u.hotel?.hotel_slug ?? '',
  hotelName: u.hotel?.hotel_name ?? '',
});

@Injectable({ providedIn: 'root' })
export class StaffSession {
  private readonly api = inject(HttpService);
  private readonly backend = inject(HttpBackend);
  private readonly router = inject(Router);
  private readonly push = inject(StaffNotifyService);

  private refreshTimer: ReturnType<typeof setTimeout> | null = null;
  /** consecutive network failures of the scheduled refresh (for backoff) */
  private refreshFailures = 0;

  readonly user = signal<StaffUser | null>(this.hasToken() ? loadJson<StaffUser | null>(USER_KEY, null) : null);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');
  readonly isSuperAdmin = computed(() => this.user()?.role === 'super_admin');

  constructor() {
    if (this.hasToken()) this.scheduleRefresh();

    // Shared state with the HTTP interceptor: one refresh lock, one "cleared" signal
    authEvents.subscribe((ev) => {
      if (ev.type === 'refreshed') {
        if (ev.user) this.setUser(toUser(ev.user));
        this.refreshFailures = 0;
        this.scheduleRefresh();
      } else {
        this.resetLocal();
        void this.push.unsubscribeLocal();
      }
    });

    // Other tabs: token renewed / logged in / logged out
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key !== null && e.key !== TOKEN_KEY && e.key !== REFRESH_TOKEN_KEY && e.key !== USER_KEY) return;
        if (!this.hasToken()) {
          if (this.user()) {
            this.resetLocal();
            if (/^\/(staff|super-admin)\b/.test(window.location.pathname)) void this.router.navigate(['/staff/login']);
          }
          return;
        }
        if (e.key === USER_KEY || e.key === null) {
          const u = loadJson<StaffUser | null>(USER_KEY, null);
          if (u) this.user.set(u);
        }
        if (e.key === TOKEN_KEY || e.key === null) {
          this.refreshFailures = 0;
          this.scheduleRefresh();
        }
      });
    }
  }

  private hasToken(): boolean {
    try { return !!(localStorage.getItem(TOKEN_KEY) || localStorage.getItem(REFRESH_TOKEN_KEY)); } catch { return false; }
  }

  private stopRefreshTimer(): void {
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = null;
  }

  /** random 0-30s so many open tabs/devices don't all refresh at the same instant */
  private jitter(): number {
    return Math.floor(Math.random() * 30_000);
  }

  private scheduleRefresh(): void {
    this.stopRefreshTimer();
    let token = '';
    try { token = localStorage.getItem(TOKEN_KEY) ?? ''; } catch { /* ignore */ }
    if (!token && !this.hasToken()) return;
    const expMs = token ? readTokenExpMs(token) : null;
    // Refresh ~2 minutes before the 1-hour access token expires (min 30s) + jitter
    const base = expMs ? Math.max(30_000, expMs - Date.now() - 150_000) : token ? 55 * 60_000 : 0;
    this.refreshTimer = setTimeout(() => { void this.refreshSession(); }, base + this.jitter());
  }

  /** network/5xx: try again with exponential backoff (15s, 30s, 60s ... max 5 min) */
  private scheduleRetry(): void {
    this.stopRefreshTimer();
    const delay = Math.min(5 * 60_000, 15_000 * 2 ** Math.min(this.refreshFailures, 5)) + this.jitter();
    this.refreshFailures++;
    this.refreshTimer = setTimeout(() => { void this.refreshSession(); }, delay);
  }

  private setUser(user: StaffUser): void {
    saveJson(USER_KEY, user);
    this.user.set(user);
  }

  private store(data: LoginData): StaffUser {
    try {
      localStorage.setItem(TOKEN_KEY, data.token);
      if (data.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh_token);
    } catch { /* ignore */ }
    const user = toUser(data.user);
    this.setUser(user);
    this.refreshFailures = 0;
    this.scheduleRefresh();
    return user;
  }

  private redirectToLogin(): void {
    if (typeof window !== 'undefined' && /^\/(staff|super-admin)\b/.test(window.location.pathname)) {
      void this.router.navigate(['/staff/login']);
    }
  }

  /**
   * Uses the interceptor's shared refresh (one in-flight request for all callers/tabs).
   * Only a real auth failure (401/403) logs out; offline/5xx keeps the session and retries later.
   */
  async refreshSession(): Promise<boolean> {
    const r = await runTokenRefresh(this.backend, { onlyIfStale: true });
    if (r.status === 'ok') {
      // 'refreshed' event already updated user + timer when a network refresh happened;
      // if another tab had already renewed the token we just reschedule from the stored one.
      this.refreshFailures = 0;
      if (r.user) this.setUser(toUser(r.user));
      this.scheduleRefresh();
      return true;
    }
    if (r.status === 'auth') {
      this.clear();
      this.redirectToLogin();
      return false;
    }
    this.scheduleRetry();
    return false;
  }

  async login(email: string, password: string): Promise<StaffUser> {
    return this.store(await this.api.post<LoginData>(API_CONSTANT.login, { email: email.trim(), password }));
  }

  async registerHotel(payload: FormData | Record<string, string>): Promise<StaffUser> {
    return this.store(await this.api.post<LoginData>(API_CONSTANT.registerHotel, payload));
  }

  async updateProfile(staff_name: string): Promise<StaffUser> {
    const u = await this.api.put<LoginData['user']>(API_CONSTANT.updateProfile, { staff_name });
    const user = toUser(u);
    this.setUser(user);
    return user;
  }

  async changePassword(current_password: string, new_password: string): Promise<void> {
    const res = await this.api.post<{ token?: string; refresh_token?: string } | null>(API_CONSTANT.changePassword, { current_password, new_password });
    // Password badalne se purane tokens band ho jaate hain: server ke naye tokens save karo warna logout ho jayega
    if (res?.token) {
      try {
        localStorage.setItem(TOKEN_KEY, res.token);
        if (res.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, res.refresh_token);
      } catch { /* ignore */ }
      this.refreshFailures = 0;
      this.scheduleRefresh();
    }
  }

  /**
   * true = allowed in. A real auth failure (401/403 after the interceptor's refresh attempt) logs out.
   * Offline / server down / timeout: keep the cached user and let them in (the screens show offline state).
   */
  async verify(): Promise<boolean> {
    if (!this.hasToken()) {
      this.resetLocal();
      try { localStorage.removeItem(USER_KEY); } catch { /* ignore */ }
      return false;
    }
    try {
      const u = await this.api.get<LoginData['user']>(API_CONSTANT.me);
      this.setUser(toUser(u));
      if (!this.refreshTimer) this.scheduleRefresh();
      return true;
    } catch (e) {
      // 403 = account/hotel blocked. 401 = the interceptor already tried a refresh: if it was rejected the
      // tokens are gone now; if tokens are still there the refresh only failed on the network -> keep session.
      if (e instanceof ApiError && isAuthFailureStatus(e.status) && (e.status === 403 || !this.hasToken())) {
        this.clear();
        return false;
      }
      if (!this.refreshTimer) this.scheduleRetry();
      return !!this.user();
    }
  }

  /** local signal + timer only (storage already handled by the caller) */
  private resetLocal(): void {
    this.stopRefreshTimer();
    this.refreshFailures = 0;
    this.user.set(null);
  }

  private clear(): void {
    this.resetLocal();
    clearStoredAuth();
  }

  /** Unsubscribes this device from push (while still authenticated) and then clears the session. Never throws. */
  async logout(): Promise<void> {
    try {
      await Promise.race([this.push.disable(), new Promise((res) => setTimeout(res, 5000))]);
    } catch { /* push failure must not block logout */ }
    this.clear();
  }
}

export const staffGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const session = inject(StaffSession);
  return (await session.verify()) ? true : router.createUrlTree(['/staff/login']);
};

/** Landing page for each role (used by redirects and role guards) */
export const staffHomeFor = (role: StaffRole | undefined): string => {
  switch (role) {
    case 'super_admin': return '/super-admin/dashboard';
    case 'admin': return '/staff/admin/dashboard';
    case 'kitchen': return '/staff/kitchen';
    default: return '/staff/counter';
  }
};

/** Route guard factory: only the listed roles may open the page; others go to their own home screen. */
export const roleGuard = (...roles: StaffRole[]): CanActivateFn => () => {
  const router = inject(Router);
  const role = inject(StaffSession).user()?.role;
  if (!role) return router.createUrlTree(['/staff/login']);
  return roles.includes(role) ? true : router.parseUrl(staffHomeFor(role));
};

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  return inject(StaffSession).user()?.role === 'admin' ? true : router.createUrlTree(['/staff']);
};

export const superAdminGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const session = inject(StaffSession);
  if (!(await session.verify())) return router.createUrlTree(['/staff/login']);
  return session.user()?.role === 'super_admin' ? true : router.createUrlTree(['/staff']);
};
