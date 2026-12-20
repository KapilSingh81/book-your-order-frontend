import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { PublicLeadsService } from '../../services/public-leads.service';
import { PricingCardComponent } from '../../components/pricing-card/pricing-card.component';

@Component({
  selector: 'app-public-pricing',
  imports: [RouterLink, PricingCardComponent],
  template: `
    <section class="bg-forest-900 py-14 text-white">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-8">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-marigold-300">
          {{ lang.t('Simple, Authoritative Plans', 'सीधे और पारदर्शी प्लान') }}
        </span>
        <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          {{ lang.t('Start free. Upgrade only when you need more capacity.', 'मुफ़्त शुरू करें। जरूरत बढ़ने पर ही अपग्रेड करें।') }}
        </h1>
        <p class="mx-auto mt-3 max-w-2xl text-white/80">
          {{ lang.t(
            'Every restaurant begins on the Free Starter plan (1 staff, 1 table, 3 menu items) with zero card required.',
            'हर रेस्तरां Free Starter प्लान (1 स्टाफ, 1 टेबल, 3 डिश) से बिना कार्ड के शुरू कर सकता है।'
          ) }}
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        @for (p of leads.plans(); track p.pk_plan_id) {
          <app-pricing-card
            [plan]="p"
            [highlighted]="p.plan_code === 'quarterly_3m'"
            [badge]="p.plan_code === 'quarterly_3m' ? 'Most Popular' : (p.plan_code === 'annual' ? 'Best Value' : '')"
          />
        }
      </div>

      <!-- Full Comparison Table -->
      <div class="mt-14 rounded-3xl border border-line bg-white p-6 sm:p-8">
        <h2 class="font-display text-2xl font-extrabold text-ink">Plan Capacity &amp; Feature Comparison</h2>
        <p class="mt-1 text-sm text-muted">Live limits synchronized directly with our subscription service.</p>

        <div class="mt-6 overflow-x-auto">
          <table class="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr class="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th class="py-3 pr-4">Capability</th>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <th class="px-3 py-3 text-center font-extrabold text-ink">{{ p.plan_name }}</th>
                }
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr>
                <td class="py-3 pr-4 font-semibold">Billing Interval</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center text-muted">{{ p.duration_days ? p.duration_days + ' days' : 'Unlimited free' }}</td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">Non-Owner Staff Accounts</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center font-bold">{{ p.max_staff }}</td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">Dining Tables &amp; QR Codes</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center font-bold">{{ p.max_tables }}</td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">Menu Items / Recipes</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center font-bold">{{ p.max_dishes }}</td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">Custom Hotel Studio &amp; Order Stages</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center"><i class="fa-solid fa-check text-leaf" aria-label="Included"></i></td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">Multi-Guest Split Bill &amp; PDF Invoices</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center"><i class="fa-solid fa-check text-leaf" aria-label="Included"></i></td>
                }
              </tr>
              <tr>
                <td class="py-3 pr-4 font-semibold">EN / हिंदी Bilingual Support</td>
                @for (p of leads.plans(); track p.pk_plan_id) {
                  <td class="px-3 py-3 text-center"><i class="fa-solid fa-check text-leaf" aria-label="Included"></i></td>
                }
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-6 rounded-2xl bg-paper p-4 text-xs leading-relaxed text-muted">
          <strong class="text-ink">Billing &amp; Renewal Notes:</strong>
          Prices shown above reflect current active platform plans. Applicable taxes (if any) are confirmed at subscription activation. If a paid plan expires without renewal, your existing menu, tables, and history stay readable while new additions above the Free Starter limits are paused until renewal.
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-white p-6">
        <div>
          <h3 class="font-display text-xl font-extrabold text-ink">Need help choosing or setting up multiple outlets?</h3>
          <p class="mt-1 text-sm text-muted">Request a walkthrough with our onboarding team.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a routerLink="/demo" class="inline-flex h-11 items-center rounded-2xl border border-forest-900 px-5 text-sm font-bold text-forest-900 hover:bg-paper">Book a Demo</a>
          <a routerLink="/staff/register" (click)="analytics.track('register_click', { location: 'pricing_bottom' })" class="inline-flex h-11 items-center rounded-2xl bg-marigold-400 px-5 text-sm font-extrabold text-forest-950 hover:bg-marigold-300">Get Started Free</a>
        </div>
      </div>
    </section>
  `,
})
export class PublicPricingComponent implements OnInit {
  readonly lang = inject(LanguageService);
  readonly leads = inject(PublicLeadsService);
  readonly analytics = inject(AnalyticsService);
  private readonly seo = inject(SeoService);

  async ngOnInit(): Promise<void> {
    const plans = await this.leads.loadPlans();
    this.seo.update({
      title: 'Pricing | Book Your Order — Free Starter & Restaurant Plans',
      description: 'Compare Book Your Order plans: Free Starter (1 staff, 1 table, 3 recipes), Starter Monthly, Quarterly 3-Month, and Annual Pro.',
      path: '/pricing',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'Book Your Order Subscription Plans',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer',
          name: p.plan_name,
          price: String(p.price),
          priceCurrency: p.currency_code || 'INR',
          description: p.description,
        })),
      },
    });
    this.analytics.track('pricing_view');
  }
}
