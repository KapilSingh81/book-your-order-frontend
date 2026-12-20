import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { MenuService } from '../../../customer/services/menu.service';
import { DayReport, dayReportCsv, dayReportPdf, dayReportXlsx, hourLabel, reportFileName, shiftDay } from './day-report.model';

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
  /** Kaunsi file ban rahi hai (button par spinner) */
  readonly exporting = signal<'' | 'xlsx' | 'pdf'>('');

  private asked: Record<string, string> = {};
  /** Ek din ya from-to range chunne wala form */
  readonly rangeMode = signal(false);
  readonly isRange = computed(() => (this.report()?.days ?? 1) > 1);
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
      const from = q.get('from') ?? '', to = q.get('to') ?? '';
      this.asked = from && to ? { from, to } : { date: q.get('date') ?? '' };
      if (from && to) this.rangeMode.set(true);
      void this.load();
    });
  }

  async load(): Promise<void> {
    const no = ++this.requestNo;
    this.loading.set(true);
    this.error.set('');
    try {
      const data = await this.api.get<DayReport>(API_CONSTANT.hotelDayReport, this.asked);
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

  /** From-to report. Ulta chuna to seedha kar do */
  openRange(from: string, to: string): void {
    if (!from || !to) return;
    if (to < from) [from, to] = [to, from];
    if (from === to) { this.open(from); return; }
    void this.router.navigate([], { relativeTo: this.route, queryParams: { from, to, date: null } });
  }

  /** Jaldi chunne ke liye: pichhle 7 / 30 din, is mahine, pichhle mahine */
  preset(kind: '7' | '30' | 'month' | 'lastMonth'): void {
    const today = this.report()?.today;
    if (!today) return;
    if (kind === '7' || kind === '30') { this.openRange(shiftDay(today, -(Number(kind) - 1)), today); return; }
    const first = `${today.slice(0, 8)}01`;
    if (kind === 'month') { this.openRange(first, today); return; }
    const lastEnd = shiftDay(first, -1);
    this.openRange(`${lastEnd.slice(0, 8)}01`, lastEnd);
  }

  setRangeMode(on: boolean): void {
    this.rangeMode.set(on);
    if (!on && this.isRange()) this.open(null);
  }

  open(date: string | null): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { date: date || null, from: null, to: null } });
  }

  step(by: number): void {
    const r = this.report();
    if (!r) return;
    const next = shiftDay(r.date, by);
    if (next <= r.today) this.open(next === r.today ? null : next);
  }

  /** Samay hamesha hotel ki ghadi me, dekhne wala kahin bhi ho */
  readonly time = (iso: string): string =>
    new Intl.DateTimeFormat('en-IN', {
      ...(this.isRange() ? { day: 'numeric', month: 'short' } : {}),
      hour: 'numeric', minute: '2-digit', timeZone: this.report()?.timezone,
    }).format(new Date(iso)).toUpperCase();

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

  private save(blob: Blob, ext: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const r = this.report();
    a.download = `${r ? reportFileName(r) : 'report'}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  downloadCsv(): void {
    const r = this.report();
    if (!r) return;
    this.save(new Blob([dayReportCsv(r, this.menu.hotel().name, this.time)], { type: 'text/csv;charset=utf-8' }), 'csv');
  }

  async download(kind: 'xlsx' | 'pdf'): Promise<void> {
    const r = this.report();
    if (!r || this.exporting()) return;
    this.exporting.set(kind);
    try {
      const make = kind === 'xlsx' ? dayReportXlsx : dayReportPdf;
      this.save(await make(r, this.menu.hotel().name, this.time), kind);
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.exporting.set('');
    }
  }
}
