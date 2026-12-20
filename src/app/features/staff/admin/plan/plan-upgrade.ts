import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { ApiError } from '../../../shared/services/http.services.ts/http.services';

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

interface CheckoutResp {
  key_id: string;
  order_id: string;
  amount: number;
  currency: string;
  plan: { id: number; name: string; duration_days: number };
  prefill: { name: string; email: string; contact: string };
  business_name: string;
}

interface RazorpaySuccess { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }
type RazorpayCtor = new (opts: Record<string, unknown>) => { open(): void; on(ev: string, cb: (r: { error?: { description?: string } }) => void): void };

const CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';
let checkoutScript: Promise<RazorpayCtor> | null = null;
/** Razorpay checkout script sirf tab load hota hai jab owner Pay dabaye */
function loadCheckout(): Promise<RazorpayCtor> {
  const w = window as unknown as { Razorpay?: RazorpayCtor };
  if (w.Razorpay) return Promise.resolve(w.Razorpay);
  checkoutScript ??= new Promise<RazorpayCtor>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = CHECKOUT_SRC;
    s.async = true;
    s.onload = () => (w.Razorpay ? resolve(w.Razorpay) : reject(new Error('Payment window could not load')));
    s.onerror = () => { checkoutScript = null; reject(new Error('Payment window could not load. Check your internet and try again.')); };
    document.head.appendChild(s);
  });
  return checkoutScript;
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

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
              @let isCurrent = p.pk_plan_id === d.current?.pk_plan_id;
              @let canRenew = isCurrent && +p.price > 0;
              <button type="button" (click)="upgrade(p)" [disabled]="(isCurrent && !canRenew) || paying() !== null" class="mt-auto pt-4">
                <span class="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-extrabold" [class]="isCurrent && !canRenew ? 'bg-paper text-muted' : 'bg-marigold-400 text-forest-950 hover:bg-marigold-300'">
                  @if (paying() === p.pk_plan_id) {
                    <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Processing...
                  } @else if (isCurrent && !canRenew) {
                    Current Plan
                  } @else if (+p.price > 0) {
                    <i class="fa-solid fa-lock text-[10px]" aria-hidden="true"></i>
                    {{ canRenew ? 'Renew' : 'Pay' }} {{ p.price | currency: (p.currency_code || 'INR') : 'symbol-narrow' : '1.0-0' }}
                  } @else {
                    Switch to Free
                  }
                </span>
              </button>
            </article>
          }
        </div>
        <p class="mt-5 flex items-center gap-2 text-xs text-muted">
          <i class="fa-solid fa-shield-halved text-leaf" aria-hidden="true"></i>
          Secure payment by Razorpay: UPI, cards, net banking and wallets. Your plan activates as soon as the payment is confirmed.
        </p>
      }
    </main>
  `,
})
export class PlanUpgrade implements OnInit {
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);
  readonly data = signal<PlansResp | null>(null);
  readonly paying = signal<number | null>(null);

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try { this.data.set(await this.api.get<PlansResp>(API_CONSTANT.hotelPlans)); } catch { /* ignore */ }
  }

  async upgrade(p: Plan): Promise<void> {
    if (this.paying() !== null) return;
    if (!(Number(p.price) > 0)) return this.requestManual(p, 'FREE');
    this.paying.set(p.pk_plan_id);
    try {
      const [co, Razorpay] = await Promise.all([
        this.api.post<CheckoutResp>(API_CONSTANT.hotelPlanCheckout, { plan_id: p.pk_plan_id }),
        loadCheckout(),
      ]);
      const rzp = new Razorpay({
        key: co.key_id,
        order_id: co.order_id,
        amount: co.amount,
        currency: co.currency,
        name: 'Book Your Order',
        description: `${co.plan.name} plan${co.business_name ? ' · ' + co.business_name : ''}`,
        image: `${location.origin}/images/logo.svg`,
        prefill: co.prefill,
        theme: { color: '#0c3530' },
        handler: (r: RazorpaySuccess) => { void this.verify(r); },
        modal: { ondismiss: () => this.paying.set(null), confirm_close: true },
      });
      rzp.on('payment.failed', (r) => {
        this.notify.error(r.error?.description || 'Payment failed. No money was taken, please try again.', 'Payment failed');
      });
      rzp.open();
    } catch (err) {
      this.paying.set(null);
      // Online payment abhi set nahi (503): purana manual request wala tarika
      if (err instanceof ApiError && err.status === 503) {
        const ref = window.prompt(`Online payment is not available right now. Enter your UPI / payment reference for ${p.plan_name} (${p.currency_symbol || '₹'}${p.price}):`, '');
        if (ref !== null) await this.requestManual(p, ref);
        return;
      }
      this.notify.error((err as Error).message);
    }
  }

  private async verify(r: RazorpaySuccess): Promise<void> {
    this.paying.set(-1);
    try {
      const res = await this.api.post<{ status: 'active' | 'pending' }>(API_CONSTANT.hotelPlanVerify, r);
      if (res?.status === 'active') this.notify.success('Payment successful. Your new plan is active!', 'Plan activated');
      else this.notify.info('Payment received. Your plan will be activated in a few minutes.', 'Payment received');
      await this.load();
    } catch (err) {
      this.notify.error(`${(err as Error).message} Payment id: ${r.razorpay_payment_id}`, 'Verification problem');
    } finally {
      this.paying.set(null);
    }
  }

  private async requestManual(p: Plan, ref: string): Promise<void> {
    try {
      await this.api.post(API_CONSTANT.hotelPlanUpgrade, { plan_id: p.pk_plan_id, payment_ref: ref, payment_mode: 'upi' });
      this.notify.success(Number(p.price) > 0 ? 'Plan request submitted!' : 'Plan activated', 'Plan');
      await this.load();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }
}
