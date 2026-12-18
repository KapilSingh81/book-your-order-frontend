import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';

@Component({
  selector: 'app-public-terms',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-4xl px-4 py-12 sm:px-8 lg:py-16">
      <h1 class="font-display text-3xl font-extrabold text-ink sm:text-4xl">Terms of Service</h1>
      <p class="mt-2 text-xs font-semibold text-muted">Last updated: December 17, 2026</p>

      <div class="mt-8 space-y-6 rounded-3xl border border-line bg-white p-6 text-sm leading-relaxed text-ink/85 sm:p-8">
        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">1. Platform Scope</h2>
          <p class="mt-2">
            Book Your Order provides software tools for digital menus, table QR ordering, kitchen/counter ticket workflows, split billing, and restaurant analytics. Each participating restaurant is solely responsible for food preparation, menu accuracy, pricing, taxes (such as GST), and offline bill settlement.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">2. Accounts &amp; Subscription Plans</h2>
          <p class="mt-2">
            New restaurants start on the Free Starter plan with defined resource limits (staff, tables, and menu items). Paid plans expand capacity for the stated duration. If a paid plan expires, existing records remain accessible while creating new items above Free Starter limits is restricted until renewal.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">3. Acceptable Use</h2>
          <p class="mt-2">
            Users agree not to misuse public QR ordering endpoints, submit automated spam to demo or support forms, or attempt unauthorized access to another restaurant&apos;s data or administrative panels.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">4. Support &amp; Availability</h2>
          <p class="mt-2">
            We strive to keep the platform fast and reliable, including PWA offline caching for guest menu shells. For technical support or billing queries, reach out via our <a routerLink="/contact" class="font-bold text-forest-800 underline">Contact page</a>.
          </p>
        </section>
      </div>
    </section>
  `,
})
export class PublicTermsComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Terms of Service | Book Your Order',
      description: 'Terms governing the use of Book Your Order QR ordering and restaurant management software.',
      path: '/terms',
    });
  }
}
