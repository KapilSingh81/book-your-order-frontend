import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

interface Plan {
  pk_plan_id: number;
  plan_code: string;
  plan_name: string;
  description: string;
  duration_days: number;
  price: number;
  currency_code?: string;
  currency_symbol?: string;
  max_staff: number;
  max_tables: number;
  max_dishes: number;
  whatsapp_enabled: boolean;
}

interface PlansResp {
  current: Plan | null;
  expired: boolean;
  expiresAt: string | null;
  usage: { staff: number; tables: number; dishes: number };
  plans: Plan[];
  subscriptions: { pk_sub_id: number; billing_cycle: string; amount_paid: number; status: string; createdAt: string }[];
}

@Component({
  selector: 'app-plan-upgrade',
  imports: [CurrencyPipe, DatePipe],
  host: { class: 'flex flex-1 flex-col' },
  template: `
    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
      <h1 class="text-3xl font-extrabold">Subscription & Plan Limits</h1>
      <p class="mt-1 text-muted">Manage your plan capacity for staff, tables, and recipes.</p>

      @if (data(); as d) {
        <section class="mt-6 rounded-3xl border border-line bg-white p-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="text-xs font-bold uppercase text-muted">Active Plan</p>
              <h2 class="font-display text-2xl font-extrabold text-forest-900">{{ d.current?.plan_name || 'Free Starter' }}</h2>
              @if (d.expiresAt) { <p class="text-xs text-muted">Expires: {{ d.expiresAt | date: 'mediumDate' }}</p> }
            </div>
            <div class="flex flex-wrap gap-4 text-sm">
              <div class="rounded-2xl bg-paper px-4 py-2">Staff: <b>{{ d.usage.staff }} / {{ d.current?.max_staff }}</b></div>
              <div class="rounded-2xl bg-paper px-4 py-2">Tables: <b>{{ d.usage.tables }} / {{ d.current?.max_tables }}</b></div>
              <div class="rounded-2xl bg-paper px-4 py-2">Recipes: <b>{{ d.usage.dishes }} / {{ d.current?.max_dishes }}</b></div>
            </div>
          </div>
        </section>

        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          @for (p of d.plans; track p.pk_plan_id) {
            <article class="flex flex-col rounded-3xl border bg-white p-5" [class]="p.pk_plan_id === d.current?.pk_plan_id ? 'border-2 border-forest-900' : 'border-line'">
              <h3 class="font-display text-xl font-extrabold">{{ p.plan_name }}</h3>
              <p class="mt-1 font-display text-3xl font-extrabold text-forest-900">{{ p.price | currency: (p.currency_code || 'INR') : 'symbol-narrow' : '1.0-0' }}</p>
              <p class="text-xs text-muted">{{ p.duration_days ? p.duration_days + ' days' : 'Unlimited free tier' }}</p>
              <p class="mt-3 text-xs text-muted">{{ p.description }}</p>
              <ul class="mt-4 space-y-1.5 text-xs font-semibold">
                <li><i class="fa-solid fa-check mr-1.5 text-leaf"></i>Up to {{ p.max_staff }} staff</li>
                <li><i class="fa-solid fa-check mr-1.5 text-leaf"></i>Up to {{ p.max_tables }} tables</li>
                <li><i class="fa-solid fa-check mr-1.5 text-leaf"></i>Up to {{ p.max_dishes }} recipes</li>
              </ul>
              <button type="button" (click)="upgrade(p)" [disabled]="p.pk_plan_id === d.current?.pk_plan_id" class="mt-auto pt-4">
                <span class="flex h-10 w-full items-center justify-center rounded-xl text-xs font-extrabold" [class]="p.pk_plan_id === d.current?.pk_plan_id ? 'bg-paper text-muted' : 'bg-marigold-400 text-forest-950 hover:bg-marigold-300'">
                  {{ p.pk_plan_id === d.current?.pk_plan_id ? 'Current Plan' : 'Request Upgrade' }}
                </span>
              </button>
            </article>
          }
        </div>
      }
    </main>
  `,
})
export class PlanUpgrade implements OnInit {
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);
  readonly data = signal<PlansResp | null>(null);

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try { this.data.set(await this.api.get<PlansResp>(API_CONSTANT.hotelPlans)); } catch { /* ignore */ }
  }

  async upgrade(p: Plan): Promise<void> {
    const sym = p.currency_symbol || '₹';
    const ref = Number(p.price) > 0 ? window.prompt(`Enter UPI / payment reference for ${p.plan_name} (${sym}${p.price}):`, '') : 'FREE';
    if (ref === null) return;
    try {
      await this.api.post(API_CONSTANT.hotelPlanUpgrade, { plan_id: p.pk_plan_id, payment_ref: ref, payment_mode: 'upi' });
      this.notify.success('Plan request submitted!', 'Plan');
      await this.load();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }
}
