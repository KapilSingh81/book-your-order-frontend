import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';

@Component({
  selector: 'app-public-privacy',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-4xl px-4 py-12 sm:px-8 lg:py-16">
      <h1 class="font-display text-3xl font-extrabold text-ink sm:text-4xl">Privacy Policy</h1>
      <p class="mt-2 text-xs font-semibold text-muted">Last updated: December 17, 2026</p>

      <div class="mt-8 space-y-6 rounded-3xl border border-line bg-white p-6 text-sm leading-relaxed text-ink/85 sm:p-8">
        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">1. Information We Collect</h2>
          <p class="mt-2">
            <strong>Restaurant Owners &amp; Staff:</strong> When you register a restaurant or staff account, we store your business name, owner name, phone number, email address, city, address, optional coordinates, uploaded logo/cover images, and hashed login credentials.
          </p>
          <p class="mt-2">
            <strong>Table QR Diners:</strong> When guests scan a table QR code, we assign a local browser guest identifier (<code>client_id</code>) and optionally your entered display name and seat number so orders and split bills remain accurate for your table session.
          </p>
          <p class="mt-2">
            <strong>Demo &amp; Contact Enquiries:</strong> Forms submitted on <code>/demo</code> or <code>/contact</code> store the business name, contact name, phone or email, optional city/message, and referral/UTM source tags strictly to respond to your enquiry.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">2. Payments &amp; Financial Data</h2>
          <p class="mt-2">
            Dining orders placed through table QR menus are settled directly at the restaurant counter via offline modes (such as UPI, Cash, or Card). Book Your Order does not collect or store customer credit/debit card numbers on guest ordering screens.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">3. Analytics &amp; Cookies</h2>
          <p class="mt-2">
            We track non-personal conversion events (such as page views, demo submissions, and registration clicks) and preserve campaign attribution parameters in session storage without attaching personal information to analytics events.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">4. Tenant Isolation &amp; Data Access</h2>
          <p class="mt-2">
            Each partner restaurant&apos;s orders, staff, tables, and revenue records are isolated by restaurant tenant and protected by authenticated role checks. Public marketing routes never query private restaurant operational data.
          </p>
        </section>

        <section>
          <h2 class="font-display text-lg font-extrabold text-ink">5. Contact for Privacy Requests</h2>
          <p class="mt-2">
            To request updates or deletion of your restaurant account or enquiry details, please submit a request on our <a routerLink="/contact" class="font-bold text-forest-800 underline">Contact page</a>.
          </p>
        </section>
      </div>
    </section>
  `,
})
export class PublicPrivacyComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Privacy Policy | Book Your Order',
      description: 'Read how Book Your Order handles restaurant account data, table QR guest sessions, demo requests, and analytics.',
      path: '/privacy',
    });
  }
}
