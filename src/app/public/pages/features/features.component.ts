import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { FeatureCardComponent } from '../../components/feature-card/feature-card.component';

@Component({
  selector: 'app-public-features',
  imports: [RouterLink, FeatureCardComponent],
  template: `
    <section class="bg-forest-900 py-14 text-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-marigold-300">
          {{ lang.t('Product Capabilities', 'प्रोडक्ट फीचर्स') }}
        </span>
        <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          {{ lang.t('Built for every screen in your restaurant.', 'आपके रेस्तरां की हर स्क्रीन के लिए तैयार।') }}
        </h1>
        <p class="mt-3 max-w-2xl text-white/80">
          {{ lang.t(
            'Explore how Book Your Order connects guest QR menus, counter billing, kitchen preparation, and owner analytics without extra hardware.',
            'जानें कैसे Book Your Order ग्राहक QR मेनू, काउंटर बिलिंग, किचन बोर्ड और मालिक के डैशबोर्ड को जोड़ता है।'
          ) }}
        </p>

        <div class="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Feature categories">
          @for (tab of tabs; track tab.key) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === tab.key"
              (click)="activeTab.set(tab.key)"
              class="h-10 rounded-full px-4 text-xs font-extrabold transition"
              [class]="activeTab() === tab.key ? 'bg-marigold-400 text-forest-950' : 'bg-white/10 text-white hover:bg-white/20'"
            >
              {{ tab.label }}
            </button>
          }
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
      @if (activeTab() === 'all' || activeTab() === 'guest') {
        <div class="mb-12">
          <h2 class="font-display text-2xl font-extrabold text-ink">1. Guest QR Ordering &amp; Dining Experience</h2>
          <p class="mt-1 text-sm text-muted">Fast, mobile-first ordering directly from the table QR code.</p>
          <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <app-feature-card
              icon="fa-qrcode"
              title="Instant Table QR Menu"
              description="Each table receives a secure QR token. Guests scan and land directly on your branded menu with table pre-selected."
              [points]="['No app download needed', 'Optional geo-radius dining check', 'Switch table or seat anytime']"
            />
            <app-feature-card
              icon="fa-layer-group"
              title="Add Items Across Multiple Rounds"
              description="Diners can order starters first and add breads, mains, or drinks later — every round merges into one running session bill."
              [points]="['Continuous dining session', 'Edit or cancel before cooking starts', 'Live stage progress tracking']"
            />
            <app-feature-card
              icon="fa-users"
              title="Per-Guest Split Billing"
              description="Multiple guests scanning the same table QR can identify their seat/name and view My bill or Whole table."
              [points]="['Separate tracking per phone', 'Clear item-level breakdown', 'Call waiter or request bill alert']"
            />
          </div>
        </div>
      }

      @if (activeTab() === 'all' || activeTab() === 'operations') {
        <div class="mb-12">
          <h2 class="font-display text-2xl font-extrabold text-ink">2. Counter, Kitchen &amp; Billing Operations</h2>
          <p class="mt-1 text-sm text-muted">Keep counter and kitchen teams synchronized without shouting order tickets.</p>
          <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <app-feature-card
              icon="fa-bell"
              title="Real-Time SSE + Push + Sound"
              description="New orders and waiter/bill requests appear live on Counter and Kitchen screens with audible sound and browser push alerts."
              [points]="['Live server-sent events', 'Works across phones & desktop screens', 'Mark orders across custom stages']"
            />
            <app-feature-card
              icon="fa-file-invoice-dollar"
              title="Offline Settlement & PDF Invoice"
              description="Record counter payments via UPI, Cash, or Card and let customers download a clean GST-ready PDF receipt."
              [points]="['Configurable tax & service charge', 'Round-off calculation included', 'Downloadable PDF & print invoice']"
            />
            <app-feature-card
              icon="fa-user-shield"
              title="Role-Based Staff Access"
              description="Create dedicated logins for Counter and Kitchen staff so each team sees only the screens they need."
              [points]="['Owner, Counter & Kitchen roles', 'Activate or remove staff anytime', 'Personal profile & password reset']"
            />
          </div>
        </div>
      }

      @if (activeTab() === 'all' || activeTab() === 'owner') {
        <div id="formats" class="mb-12 scroll-mt-20">
          <h2 class="font-display text-2xl font-extrabold text-ink">3. Owner Analytics, Hotel Studio &amp; Reach</h2>
          <p class="mt-1 text-sm text-muted">Full control over your brand, menu, and daily performance metrics.</p>
          <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <app-feature-card
              icon="fa-chart-column"
              title="Owner Business Dashboard"
              description="Filter revenue by custom date range, compare growth vs the previous period, and inspect today's orders and customers served."
              [points]="['Daily revenue trend bar chart', 'Last 5 orders quick table', 'Live plan quota usage bar']"
            />
            <app-feature-card
              icon="fa-sliders"
              title="Dynamic Hotel Studio"
              description="Customize order workflow stages, portal colors, hero copy, payment methods, and customer permissions anytime."
              [points]="['Custom order stage labels & order', 'Logo & cover photo upload', 'Map picker for restaurant location']"
            />
            <app-feature-card
              icon="fa-star"
              title="Directory, Ratings & Bilingual Guide"
              description="Get listed on the public partner directory, collect dish ratings & complaints, and serve diners in English or हिंदी."
              [points]="['Public hotel profile & menu preview', 'Customer complaint & ticket handling', 'Built-in EN / हिंदी guide']"
            />
          </div>
        </div>
      }

      <div class="rounded-3xl bg-forest-900 p-8 text-center text-white">
        <h2 class="font-display text-2xl font-extrabold sm:text-3xl">Ready to test these features on your own menu?</h2>
        <p class="mx-auto mt-2 max-w-xl text-sm text-white/75">Start on the Free Starter plan or explore our live sample restaurant right now.</p>
        <div class="mt-6 flex flex-wrap justify-center gap-3">
          <a routerLink="/staff/register" (click)="analytics.track('register_click', { location: 'features_cta' })" class="inline-flex h-11 items-center rounded-2xl bg-marigold-400 px-6 text-sm font-extrabold text-forest-950 hover:bg-marigold-300">
            Get Started Free
          </a>
          <a routerLink="/h/hotel-sunrise" class="inline-flex h-11 items-center rounded-2xl border border-white/25 bg-white/10 px-6 text-sm font-bold text-white hover:bg-white/20">
            Try Live Sample Menu
          </a>
          <a routerLink="/demo" class="inline-flex h-11 items-center rounded-2xl px-4 text-sm font-bold text-marigold-300 underline">
            Book a Demo
          </a>
        </div>
      </div>
    </section>
  `,
})
export class PublicFeaturesComponent implements OnInit {
  readonly lang = inject(LanguageService);
  readonly analytics = inject(AnalyticsService);
  private readonly seo = inject(SeoService);

  readonly activeTab = signal<'all' | 'guest' | 'operations' | 'owner'>('all');
  readonly tabs: { key: 'all' | 'guest' | 'operations' | 'owner'; label: string }[] = [
    { key: 'all', label: 'All Features' },
    { key: 'guest', label: 'Guest QR Ordering' },
    { key: 'operations', label: 'Counter & Kitchen' },
    { key: 'owner', label: 'Owner & Studio' },
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'Features | Book Your Order — QR Menus, Split Bills & Live Kitchen',
      description: 'Explore all features of Book Your Order: QR table ordering, digital menu builder, per-guest split bills, PDF invoices, live kitchen board, and owner analytics.',
      path: '/features',
    });
    this.analytics.track('features_view');
  }
}
