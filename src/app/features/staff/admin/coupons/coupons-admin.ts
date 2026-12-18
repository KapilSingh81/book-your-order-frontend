import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { MenuService } from '../../../customer/services/menu.service';

interface Coupon {
  id: number; code: string; type: 'percent' | 'flat'; value: number; minAmount: number; maxDiscount: number | null;
  startsOn: string | null; endsOn: string | null; usageLimit: number | null; usedCount: number; active: boolean;
}

const EMPTY = { code: '', type: 'percent', value: '', minAmount: '', maxDiscount: '', usageLimit: '', startsOn: '', endsOn: '' };

/** Owner: coupon banao, aur counter khud kitni chhoot de sakta hai wo tay karo */
@Component({
  selector: 'app-coupons-admin',
  imports: [CurrencyPipe, DatePipe],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './coupons-admin.html',
})
export class CouponsAdmin {
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);

  readonly coupons = signal<Coupon[]>([]);
  readonly limit = signal('');
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly form = signal({ ...EMPTY });

  constructor() { void this.load(); }

  set(key: keyof typeof EMPTY, value: string): void { this.form.update((f) => ({ ...f, [key]: value })); }

  private async load(): Promise<void> {
    try {
      const r = await this.api.get<{ coupons: Coupon[]; counterDiscountMax: number }>(API_CONSTANT.couponList);
      this.coupons.set(r.coupons);
      this.limit.set(String(r.counterDiscountMax));
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.loading.set(false);
    }
  }

  private async run(job: () => Promise<unknown>, message: string): Promise<boolean> {
    try {
      await job();
      this.notify.success(message);
      await this.load();
      return true;
    } catch (e) {
      this.notify.error((e as Error).message);
      return false;
    }
  }

  async create(e: Event): Promise<void> {
    e.preventDefault();
    if (this.saving()) return;
    this.saving.set(true);
    if (await this.run(() => this.api.post(API_CONSTANT.couponCreate, this.form()), this.lang.t('Coupon created', 'कूपन बन गया'))) this.form.set({ ...EMPTY });
    this.saving.set(false);
  }
  saveLimit(): void { void this.run(() => this.api.put(API_CONSTANT.couponCounterLimit, { percent: this.limit() }), this.lang.t('Limit saved', 'सीमा सेव हो गई')); }
  toggle(c: Coupon): void { void this.run(() => this.api.patch(apiUrl(API_CONSTANT.couponOne, { id: c.id }), { active: !c.active }), c.active ? this.lang.t('Coupon paused', 'कूपन रोका गया') : this.lang.t('Coupon is on', 'कूपन चालू है')); }
  remove(c: Coupon): void {
    if (window.confirm(`${this.lang.t('Delete coupon', 'कूपन हटाएं')} ${c.code}?`)) void this.run(() => this.api.delete(apiUrl(API_CONSTANT.couponOne, { id: c.id })), this.lang.t('Coupon deleted', 'कूपन हटाया गया'));
  }
}
