import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { MenuService } from '../../../customer/services/menu.service';
import { LanguageService } from '../../../shared/services/language.service';

interface DashboardResponse {
  from: string;
  to: string;
  usage: { staff: number; tables: number; dishes: number };
  setup: { logo: boolean; banner: boolean; menu: boolean; tables: boolean; staff: boolean; firstOrder: boolean };
  plan: { id: number; code: string; name: string; max_staff: number; max_tables: number; max_dishes: number; expired: boolean } | null;
  kpis: { todayOrders: number; totalOrders: number; totalBills: number; customersServed: number; revenue: number; prevRevenue: number; growthPct: number };
  series: { date: string; revenue: number }[];
  lastOrders: { pk: number; id: string; table: number; customer: string; items: string; amount: number; status: string; createdAt: string }[];
}

/** Phone/laptop ke apne din se "YYYY-MM-DD" (toISOString subah 5:30 tak kal ki tareekh deta hai) */
const localDay = (shift: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + shift);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

@Component({
  selector: 'app-owner-dashboard',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  host: { class: 'flex flex-1 flex-col' },
  template: `
    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold">{{ lang.t('Business Dashboard') }}</h1>
          <p class="mt-1 text-muted">{{ menu.hotel().name }} &middot; Live revenue, plan usage and recent orders.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <a routerLink="/staff/admin/reports" class="inline-flex h-10 items-center gap-2 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white hover:bg-forest-800"><i class="fa-solid fa-file-invoice-dollar"></i> {{ lang.t("Today's full report", 'आज की पूरी रिपोर्ट') }}</a>
          <div class="flex w-full items-center gap-2 sm:w-auto">
            <input type="date" [value]="from()" (change)="from.set($any($event.target).value); load()" class="h-10 w-0 min-w-0 flex-1 rounded-xl border border-line bg-white px-2 text-xs font-semibold sm:w-auto sm:flex-none sm:px-3" [attr.aria-label]="lang.t('From date', 'शुरू की तारीख')" />
            <span class="shrink-0 text-xs text-muted">to</span>
            <input type="date" [value]="to()" (change)="to.set($any($event.target).value); load()" class="h-10 w-0 min-w-0 flex-1 rounded-xl border border-line bg-white px-2 text-xs font-semibold sm:w-auto sm:flex-none sm:px-3" [attr.aria-label]="lang.t('To date', 'आखिरी तारीख')" />
          </div>
        </div>
      </div>

      @if (error()) {
        <p class="mt-5 rounded-2xl border border-chili-500/40 bg-white p-4 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p>
      }

      @if (data(); as d) {
        @if (stepsLeft().length) {
          <section class="mt-5 rounded-3xl border border-line bg-white p-5">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h2 class="text-lg font-extrabold">{{ lang.t('Finish setting up your hotel', 'अपने होटल का सेटअप पूरा करें') }}</h2>
              <p class="text-sm text-muted">{{ steps().length - stepsLeft().length }} / {{ steps().length }} {{ lang.t('done', 'पूरे') }}</p>
            </div>
            <ul class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              @for (s of steps(); track s.link + s.label) {
                <li>
                  <a [routerLink]="s.link" class="flex h-full items-center gap-3 rounded-2xl border border-line p-3 text-sm hover:bg-paper">
                    <i class="fa-solid text-lg" [class]="s.done ? 'fa-circle-check text-leaf' : 'fa-circle text-line'"></i>
                    <span [class]="s.done ? 'text-muted' : 'font-bold'">{{ s.label }}<span class="sr-only">{{ s.done ? ' (done)' : ' (to do)' }}</span></span>
                  </a>
                </li>
              }
            </ul>
          </section>
        }
        @if (d.plan) {
          <section class="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-forest-900 p-5 text-white">
            <div class="flex flex-wrap items-center gap-6">
              <div>
                <p class="text-xs text-white/65">{{ lang.t('Current Plan') }}</p>
                <p class="font-display text-lg font-extrabold text-marigold-400">{{ d.plan.name }} @if (d.plan.expired) { <span class="text-xs text-chili-500">(Expired)</span> }</p>
              </div>
              <div class="flex gap-5 text-xs">
                <span>Staff: <b>{{ d.usage.staff }} / {{ d.plan.max_staff }}</b></span>
                <span>Tables: <b>{{ d.usage.tables }} / {{ d.plan.max_tables }}</b></span>
                <span>Recipes: <b>{{ d.usage.dishes }} / {{ d.plan.max_dishes }}</b></span>
              </div>
            </div>
            <a routerLink="/staff/admin/plan" class="inline-flex h-10 items-center rounded-xl bg-marigold-400 px-4 text-xs font-extrabold text-forest-950 hover:bg-marigold-300">{{ lang.t('Manage / Upgrade Plan') }}</a>
          </section>
        }

        <section class="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div class="rounded-2xl border border-line bg-white p-4">
            <p class="text-xs font-semibold text-muted">Revenue (Selected Range)</p>
            <p class="mt-1 font-display text-2xl font-extrabold">{{ d.kpis.revenue | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</p>
            @if (d.kpis.prevRevenue > 0) {
              <p class="mt-1 text-xs font-bold" [class]="d.kpis.growthPct >= 0 ? 'text-leaf' : 'text-chili-600'">
                {{ d.kpis.growthPct >= 0 ? '+' : '' }}{{ d.kpis.growthPct }}% vs prev period
              </p>
            } @else {
              <p class="mt-1 text-xs text-muted">{{ lang.t('No sales in the previous period', 'पिछली अवधि में कोई बिक्री नहीं') }}</p>
            }
          </div>
          <div class="rounded-2xl border border-line bg-white p-4">
            <p class="text-xs font-semibold text-muted">Today's Orders</p>
            <p class="mt-1 font-display text-2xl font-extrabold">{{ d.kpis.todayOrders }}</p>
            <p class="mt-1 text-xs text-muted">{{ d.kpis.totalOrders }} in range</p>
          </div>
          <div class="rounded-2xl border border-line bg-white p-4">
            <p class="text-xs font-semibold text-muted">Total Bills</p>
            <p class="mt-1 font-display text-2xl font-extrabold">{{ d.kpis.totalBills }}</p>
          </div>
          <div class="rounded-2xl border border-line bg-white p-4">
            <p class="text-xs font-semibold text-muted">Customers Served</p>
            <p class="mt-1 font-display text-2xl font-extrabold">{{ d.kpis.customersServed }}</p>
          </div>
        </section>

        <section class="mt-6 rounded-3xl border border-line bg-white p-5">
          <h2 class="font-display text-lg font-extrabold">{{ lang.t('Daily Revenue Trend') }}</h2>
          <p class="text-sm text-muted">{{ lang.t('Select a day to open its full report.', 'पूरी रिपोर्ट देखने के लिए दिन चुनें।') }}</p>
          <div class="mt-4 flex h-44 items-end gap-1 overflow-x-auto sm:gap-2 pb-2">
            @for (pt of d.series; track pt.date) {
              <a routerLink="/staff/admin/reports" [queryParams]="{ date: pt.date }" class="group flex h-full min-w-9 flex-1 flex-col items-center justify-end gap-1" [attr.aria-label]="lang.t('Open the report for', 'रिपोर्ट खोलें') + ' ' + pt.date">
                <span class="text-[11px] font-semibold tabular-nums text-ink">{{ pt.revenue ? (pt.revenue | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0') : '' }}</span>
                <span class="w-full max-w-6 rounded-t bg-forest-700 transition-all group-hover:bg-forest-900" [style.height.px]="barPx(pt.revenue)"></span>
                <span class="text-[11px] text-muted group-hover:underline">{{ pt.date | date: 'd MMM' }}</span>
              </a>
            }
          </div>
        </section>

        <section class="mt-6 rounded-3xl border border-line bg-white p-5">
          <h2 class="font-display text-lg font-extrabold">{{ lang.t('Last 5 Orders') }}</h2>
          <div class="mt-3 overflow-x-auto">
            <table class="w-full min-w-[720px] text-left text-sm">
              <thead><tr class="border-b border-line text-xs text-muted"><th class="py-2">Order</th><th>Table</th><th>Guest</th><th>Items</th><th>Status</th><th class="text-right">Amount</th><th class="text-right">Time</th></tr></thead>
              <tbody class="divide-y divide-line">
                @for (o of d.lastOrders; track o.pk) {
                  <tr>
                    <td class="py-2.5 font-bold">{{ o.id }}</td>
                    <td>Table {{ o.table }}</td>
                    <td>{{ o.customer }}</td>
                    <td class="max-w-xs truncate text-muted">{{ o.items }}</td>
                    <td><span class="rounded-full bg-paper px-2.5 py-0.5 text-xs font-bold">{{ o.status }}</span></td>
                    <td class="text-right font-semibold tabular-nums">{{ o.amount | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</td>
                    <td class="text-right text-xs text-muted">{{ o.createdAt | date: 'd MMM, h:mm a' }}</td>
                  </tr>
                } @empty {
                  <tr><td colspan="7" class="py-6 text-center text-muted">No orders yet.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </section>
      } @else if (!error()) {
        <p class="py-20 text-center text-muted"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Loading dashboard...</p>
      }
    </main>
  `,
})
export class OwnerDashboard implements OnInit {
  private readonly api = inject(HttpService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  readonly data = signal<DashboardResponse | null>(null);
  readonly error = signal('');
  readonly from = signal(localDay(-6));
  readonly to = signal(localDay(0));

  /** Naye hotel ke zaroori kaam. Sab ho jayen to ye card gayab ho jata hai */
  readonly steps = computed(() => {
    const s = this.data()?.setup;
    if (!s) return [];
    return [
      { done: s.logo, label: this.lang.t('Upload your logo', 'अपना लोगो लगाएं'), link: '/staff/admin/hotel' },
      { done: s.banner, label: this.lang.t('Add a banner photo', 'बैनर फ़ोटो लगाएं'), link: '/staff/admin/hotel' },
      { done: s.menu, label: this.lang.t('Add dishes to the menu', 'मेनू में व्यंजन जोड़ें'), link: '/staff/admin/menu' },
      { done: s.tables, label: this.lang.t('Create tables and print QR codes', 'टेबल बनाएं और QR प्रिंट करें'), link: '/staff/admin/tables' },
      { done: s.staff, label: this.lang.t('Add counter and kitchen staff', 'काउंटर और किचन स्टाफ जोड़ें'), link: '/staff/admin/staff' },
      { done: s.firstOrder, label: this.lang.t('Receive your first order', 'पहला ऑर्डर पाएं'), link: '/staff/counter' },
    ];
  });
  readonly stepsLeft = computed(() => this.steps().filter((s) => !s.done));

  private readonly maxRev = computed(() => Math.max(1, ...(this.data()?.series.map((s) => s.revenue) ?? [1])));
  barPx(rev: number): number { return Math.max(2, Math.round((rev / this.maxRev()) * 112)); }

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try {
      this.data.set(await this.api.get<DashboardResponse>(API_CONSTANT.hotelDashboard, { from: this.from(), to: this.to() }));
      this.error.set('');
    } catch (e) {
      this.error.set((e as Error).message);
    }
  }
}
