import { Injectable, computed, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loadJson, saveJson } from '../../customer/services/local-store';
import { HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../shared/CONSTANT/API_CONSTANT';
import { TOKEN_KEY, USER_KEY } from '../../shared/services/interceptors/http.interceptor';

/** Server me role "owner" hai, screens me "admin" kehte hain */
export type StaffRole = 'counter' | 'kitchen' | 'admin';

export interface StaffUser {
  id: number;
  role: StaffRole;
  name: string;
  email: string;
  hotelId: number;
  hotelSlug: string;
  hotelName: string;
}

interface LoginData {
  token: string;
  user: {
    pk_staff_id: number;
    staff_name: string;
    email: string;
    role: string;
    fk_hotel_id: number;
    hotel: { hotel_name: string; hotel_slug: string } | null;
  };
}

const toRole = (r: string): StaffRole => (r === 'owner' ? 'admin' : r === 'kitchen' ? 'kitchen' : 'counter');

const toUser = (u: LoginData['user']): StaffUser => ({
  id: u.pk_staff_id,
  role: toRole(u.role),
  name: u.staff_name,
  email: u.email,
  hotelId: u.fk_hotel_id,
  hotelSlug: u.hotel?.hotel_slug ?? '',
  hotelName: u.hotel?.hotel_name ?? '',
});

/** Staff login (JWT). Token aur user browser me rehte hain, page refresh par bhi login bana rehta hai */
@Injectable({ providedIn: 'root' })
export class StaffSession {
  private readonly api = inject(HttpService);

  readonly user = signal<StaffUser | null>(this.hasToken() ? loadJson<StaffUser | null>(USER_KEY, null) : null);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');

  private hasToken(): boolean {
    try { return !!localStorage.getItem(TOKEN_KEY); } catch { return false; }
  }

  private store(data: LoginData): StaffUser {
    try { localStorage.setItem(TOKEN_KEY, data.token); } catch { /* ignore */ }
    const user = toUser(data.user);
    saveJson(USER_KEY, user);
    this.user.set(user);
    return user;
  }

  async login(email: string, password: string): Promise<StaffUser> {
    return this.store(await this.api.post<LoginData>(API_CONSTANT.login, { email: email.trim(), password }));
  }

  async registerHotel(payload: Record<string, string>): Promise<StaffUser> {
    return this.store(await this.api.post<LoginData>(API_CONSTANT.registerHotel, payload));
  }

  /** Token abhi bhi chalta hai ya nahi (refresh par check) */
  async verify(): Promise<boolean> {
    if (!this.hasToken()) { this.clear(); return false; }
    try {
      const u = await this.api.get<LoginData['user']>(API_CONSTANT.me);
      const user = toUser(u);
      saveJson(USER_KEY, user);
      this.user.set(user);
      return true;
    } catch {
      this.clear();
      return false;
    }
  }

  private clear(): void {
    try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); } catch { /* ignore */ }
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
