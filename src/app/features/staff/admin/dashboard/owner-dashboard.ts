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
  plan: { id: number; code: string; name: string; max_staff: number; max_tables: number; max_dishes: number; expired: boolean } | null;
  kpis: { todayOrders: number; totalOrders: number; totalBills: number; customersServed: number; revenue: number; prevRevenue: number; growthPct: number };
  series: { date: string; revenue: number }[];
  lastOrders: { pk: number; id: string; table: number; customer: string; items: string; amount: number; status: string; createdAt: string }[];
}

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
          <input type="date" [value]="from()" (change)="from.set($any($event.target).value); load()" class="h-10 rounded-xl border border-line bg-white px-3 text-xs font-semibold" />
          <span class="text-xs text-muted">to</span>
          <input type="date" [value]="to()" (change)="to.set($any($event.target).value); load()" class="h-10 rounded-xl border border-line bg-white px-3 text-xs font-semibold" />
        </div>
      </div>

      @if (data(); as d) {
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
            <p class="mt-1 text-xs font-bold" [class]="d.kpis.growthPct >= 0 ? 'text-leaf' : 'text-chili-600'">
              {{ d.kpis.growthPct >= 0 ? '+' : '' }}{{ d.kpis.growthPct }}% vs prev period
            </p>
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
          <div class="mt-4 flex h-44 items-end gap-2 overflow-x-auto pb-2">
            @for (pt of d.series; track pt.date) {
              <div class="flex min-w-8 flex-1 flex-col items-center gap-1">
                <div class="w-full max-w-10 rounded-t-lg bg-forest-900 transition-all" [style.height.%]="barPct(pt.revenue)" [title]="pt.date + ': ' + pt.revenue"></div>
                <span class="text-[10px] text-muted">{{ pt.date.slice(5) }}</span>
              </div>
            }
          </div>
        </section>

        <section class="mt-6 rounded-3xl border border-line bg-white p-5">
          <h2 class="font-display text-lg font-extrabold">{{ lang.t('Last 5 Orders') }}</h2>
          <div class="mt-3 overflow-x-auto">
            <table class="w-full text-left text-sm">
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
      } @else {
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
  readonly from = signal(new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10));
  readonly to = signal(new Date().toISOString().slice(0, 10));

  private readonly maxRev = computed(() => Math.max(1, ...(this.data()?.series.map((s) => s.revenue) ?? [1])));
  barPct(rev: number): number { return Math.max(4, Math.round((rev / this.maxRev()) * 100)); }

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try {
      this.data.set(await this.api.get<DashboardResponse>(API_CONSTANT.hotelDashboard, { from: this.from(), to: this.to() }));
    } catch { /* ignore */ }
  }
}
