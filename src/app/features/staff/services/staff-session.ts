import { Injectable, computed, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loadJson, saveJson } from '../../customer/services/local-store';
import { HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../shared/CONSTANT/API_CONSTANT';
import { REFRESH_TOKEN_KEY, TOKEN_KEY, USER_KEY } from '../../shared/services/interceptors/http.interceptor';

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
  private readonly router = inject(Router);

  private refreshTimer: ReturnType<typeof setTimeout> | null = null;

  readonly user = signal<StaffUser | null>(this.hasToken() ? loadJson<StaffUser | null>(USER_KEY, null) : null);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');
  readonly isSuperAdmin = computed(() => this.user()?.role === 'super_admin');

  constructor() {
    if (this.hasToken()) this.scheduleRefresh();
  }

  private hasToken(): boolean {
    try { return !!(localStorage.getItem(TOKEN_KEY) || localStorage.getItem(REFRESH_TOKEN_KEY)); } catch { return false; }
  }

  private readExpMs(token: string): number | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return typeof payload?.exp === 'number' ? payload.exp * 1000 : null;
    } catch {
      return null;
    }
  }

  private stopRefreshTimer(): void {
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = null;
  }

  private scheduleRefresh(): void {
    this.stopRefreshTimer();
    let token = '';
    try { token = localStorage.getItem(TOKEN_KEY) ?? ''; } catch { /* ignore */ }
    if (!token) return;
    const expMs = this.readExpMs(token);
    // Refresh 2 minutes before the 1-hour access token expires (min 30s)
    const delay = expMs ? Math.max(30_000, expMs - Date.now() - 120_000) : 55 * 60_000;
    this.refreshTimer = setTimeout(() => { void this.refreshSession(); }, delay);
  }

  private store(data: LoginData): StaffUser {
    try {
      localStorage.setItem(TOKEN_KEY, data.token);
      if (data.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh_token);
    } catch { /* ignore */ }
    const user = toUser(data.user);
    saveJson(USER_KEY, user);
    this.user.set(user);
    this.scheduleRefresh();
    return user;
  }

  async refreshSession(): Promise<boolean> {
    let rt = '';
    try { rt = localStorage.getItem(REFRESH_TOKEN_KEY) ?? ''; } catch { /* ignore */ }
    if (!rt) return false;
    try {
      const data = await this.api.post<LoginData>(API_CONSTANT.refresh, { refresh_token: rt });
      this.store(data);
      return true;
    } catch {
      this.clear();
      if (typeof window !== 'undefined' && /^\/(staff|super-admin)\b/.test(window.location.pathname)) {
        void this.router.navigate(['/staff/login']);
      }
      return false;
    }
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
    saveJson(USER_KEY, user);
    this.user.set(user);
    return user;
  }

  async changePassword(current_password: string, new_password: string): Promise<void> {
    await this.api.post(API_CONSTANT.changePassword, { current_password, new_password });
  }

  async verify(): Promise<boolean> {
    if (!this.hasToken()) { this.clear(); return false; }
    try {
      const u = await this.api.get<LoginData['user']>(API_CONSTANT.me);
      const user = toUser(u);
      saveJson(USER_KEY, user);
      this.user.set(user);
      this.scheduleRefresh();
      return true;
    } catch {
      this.clear();
      if (typeof window !== 'undefined' && /^\/(staff|super-admin)\b/.test(window.location.pathname)) {
        void this.router.navigate(['/staff/login']);
      }
      return false;
    }
  }

  private clear(): void {
    this.stopRefreshTimer();
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch { /* ignore */ }
    this.user.set(null);
  }

  logout(): void {
    this.clear();
  }
}

export const staffGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const session = inject(StaffSession);
  return (await session.verify()) ? true : router.createUrlTree(['/staff/login']);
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
