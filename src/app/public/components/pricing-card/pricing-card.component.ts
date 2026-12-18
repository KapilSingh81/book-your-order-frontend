import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PublicPlan } from '../../services/public-leads.service';

@Component({
  selector: 'app-pricing-card',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <article
      class="relative flex h-full flex-col rounded-3xl border bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
      [class]="highlighted() ? 'border-2 border-forest-900 shadow-md' : 'border-line'"
    >
      @if (badge()) {
        <span class="absolute -top-3 right-5 rounded-full bg-marigold-400 px-3 py-1 text-[11px] font-extrabold text-forest-950 shadow-sm">
          {{ badge() }}
        </span>
      }

      <div class="flex items-baseline justify-between gap-2">
        <h3 class="font-display text-xl font-extrabold text-ink">{{ plan().plan_name }}</h3>
      </div>

      <div class="mt-3 flex items-baseline gap-1.5">
        <span class="font-display text-4xl font-extrabold text-forest-900">
          {{ plan().price | currency: (plan().currency_code || 'INR') : 'symbol-narrow' : '1.0-0' }}
        </span>
        <span class="text-xs font-semibold text-muted">
          {{ plan().duration_days > 0 ? '/ ' + plan().duration_days + ' days' : '/ forever free' }}
        </span>
      </div>

      <p class="mt-2 min-h-10 text-xs leading-relaxed text-muted">{{ plan().description }}</p>

      <ul class="mt-5 space-y-2.5 border-t border-line pt-4 text-sm font-medium text-ink">
        <li class="flex items-center gap-2.5">
          <i class="fa-solid fa-users text-xs text-leaf" aria-hidden="true"></i>
          <span>Up to <b>{{ plan().max_staff }}</b> staff account{{ plan().max_staff > 1 ? 's' : '' }}</span>
        </li>
        <li class="flex items-center gap-2.5">
          <i class="fa-solid fa-qrcode text-xs text-leaf" aria-hidden="true"></i>
          <span>Up to <b>{{ plan().max_tables }}</b> table QR{{ plan().max_tables > 1 ? 's' : '' }}</span>
        </li>
        <li class="flex items-center gap-2.5">
          <i class="fa-solid fa-utensils text-xs text-leaf" aria-hidden="true"></i>
          <span>Up to <b>{{ plan().max_dishes }}</b> menu item{{ plan().max_dishes > 1 ? 's' : '' }}</span>
        </li>
        <li class="flex items-center gap-2.5">
          <i class="fa-solid fa-palette text-xs text-leaf" aria-hidden="true"></i>
          <span>Custom Hotel Studio &amp; EN/HI support</span>
        </li>
        <li class="flex items-center gap-2.5">
          <i class="fa-solid fa-file-pdf text-xs text-leaf" aria-hidden="true"></i>
          <span>Split bills &amp; PDF invoices</span>
        </li>
      </ul>

      <div class="mt-auto pt-6">
        <a
          [routerLink]="plan().price === 0 ? '/staff/register' : '/staff/register'"
          [queryParams]="{ plan: plan().plan_code }"
          class="inline-flex h-11 w-full items-center justify-center rounded-2xl text-sm font-extrabold transition"
          [class]="highlighted()
            ? 'bg-marigold-400 text-forest-950 hover:bg-marigold-300'
            : 'bg-forest-900 text-white hover:bg-forest-800'"
        >
          {{ plan().price === 0 ? 'Start Free Plan' : 'Get Started & Upgrade' }}
        </a>
      </div>
    </article>
  `,
})
export class PricingCardComponent {
  readonly plan = input.required<PublicPlan>();
  readonly highlighted = input<boolean>(false);
  readonly badge = input<string>('');
}
