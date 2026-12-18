import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { MenuService } from '../../../customer/services/menu.service';
import { DayReport, dayReportCsv, hourLabel, shiftDay } from './day-report.model';

const TOP_DISHES = 10;

@Component({
  selector: 'app-day-report',
  imports: [CurrencyPipe, DatePipe],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './day-report.html',
})
export class DayReportPage {
  private readonly api = inject(HttpService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);

  readonly report = signal<DayReport | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly allDishes = signal(false);

  private asked = '';
  private requestNo = 0;

  readonly isToday = computed(() => this.report()?.date === this.report()?.today);
  readonly isEmpty = computed(() => {
    const r = this.report();
    return !!r && !r.bills.length && !r.orders.length && !r.refunds.length && !r.cancelledBills.length && !r.feedback.complaints.length;
  });
  readonly dishes = computed(() => {
    const all = this.report()?.dishes ?? [];
    return this.allDishes() ? all : all.slice(0, TOP_DISHES);
  });
  readonly moreDishes = computed(() => Math.max(0, (this.report()?.dishes.length ?? 0) - TOP_DISHES));

  /** Pehle kaam wale ghante se aakhri tak, khali raat nahi dikhate */
  readonly hours = computed(() => {
    const all = this.report()?.hourly ?? [];
    const busy = all.filter((h) => h.orders || h.bills).map((h) => h.hour);
    if (!busy.length) return [];
    return all.slice(Math.min(...busy), Math.max(...busy) + 1);
  });
  readonly scaleMax = computed(() => {
    const max = Math.max(0, ...this.hours().map((h) => h.sales));
    if (!max) return 1;
    const unit = 10 ** Math.floor(Math.log10(max));
    return [1, 2, 3, 4, 5, 6, 8, 10].map((n) => n * unit).find((n) => n >= max) ?? max;
  });
  readonly peakHour = computed(() => {
    const top = [...this.hours()].sort((a, b) => b.sales - a.sales)[0];
    return top?.sales ? top : null;
  });

  readonly hourLabel = hourLabel;

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((q) => {
      this.asked = q.get('date') ?? '';
      void this.load();
    });
  }

  async load(): Promise<void> {
    const no = ++this.requestNo;
    this.loading.set(true);
    this.error.set('');
    try {
      const data = await this.api.get<DayReport>(API_CONSTANT.hotelDayReport, { date: this.asked });
      if (no !== this.requestNo) return; // user ne tab tak doosra din chun liya
      this.allDishes.set(false);
      this.report.set(data);
    } catch (e) {
      if (no !== this.requestNo) return;
      this.report.set(null);
      this.error.set((e as Error).message);
    } finally {
      if (no === this.requestNo) this.loading.set(false);
    }
  }

  open(date: string | null): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { date: date || null } });
  }

  step(by: number): void {
    const r = this.report();
    if (!r) return;
    const next = shiftDay(r.date, by);
    if (next <= r.today) this.open(next === r.today ? null : next);
  }

  /** Samay hamesha hotel ki ghadi me, dekhne wala kahin bhi ho */
  readonly time = (iso: string): string =>
    new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: this.report()?.timezone }).format(new Date(iso)).toUpperCase();

  share(part: number, whole: number): number {
    return whole > 0 ? Math.round((part / whole) * 100) : 0;
  }

  paymentLabel(p: 'paid' | 'unpaid' | 'cancelled'): string {
    return p === 'paid' ? this.lang.t('Paid', 'भुगतान हो गया') : p === 'unpaid' ? this.lang.t('Unpaid', 'बकाया') : this.lang.t('Cancelled', 'रद्द');
  }

  readable(code: string): string {
    const s = code.replace(/_/g, ' ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  print(): void {
    // Print me poori dish list aaye, sirf top 10 nahi
    this.allDishes.set(true);
    setTimeout(() => window.print());
  }

  downloadCsv(): void {
    const r = this.report();
    if (!r) return;
    const url = URL.createObjectURL(new Blob([dayReportCsv(r, this.menu.hotel().name, this.time)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-report-${r.date}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
