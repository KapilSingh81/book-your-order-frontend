import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { PublicLeadsService } from '../../services/public-leads.service';

@Component({
  selector: 'app-public-demo',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="bg-forest-900 py-14 text-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-marigold-300">
          {{ lang.t('Live Sandbox & Guided Demo', 'लाइव सैंपल और गाइडेड डेमो') }}
        </span>
        <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          {{ lang.t('See Book Your Order in action.', 'Book Your Order को लाइव काम करते देखें।') }}
        </h1>
        <p class="mt-3 max-w-2xl text-white/80">
          {{ lang.t(
            'Explore our sample restaurant menu right now or request a personal walkthrough tailored to your dining floor.',
            'अभी हमारा सैंपल रेस्तरां मेनू आज़माएं या अपने होटल के लिए लाइव डेमो बुक करें।'
          ) }}
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <!-- Demo Request Form -->
        <div class="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 class="font-display text-2xl font-extrabold text-ink">Request a Guided Demo</h2>
          <p class="mt-1 text-sm text-muted">Fill in your details and our team will schedule a quick walkthrough.</p>

          @if (submittedRef()) {
            <div class="mt-6 rounded-2xl border border-leaf/30 bg-leaf/10 p-6" role="status">
              <div class="flex items-center gap-3">
                <span class="grid h-10 w-10 place-items-center rounded-full bg-leaf text-white">
                  <i class="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                <div>
                  <h3 class="font-display text-lg font-extrabold text-ink">Demo Request Received</h3>
                  <p class="text-xs font-semibold text-muted">Reference: {{ submittedRef() }}</p>
                </div>
              </div>
              <p class="mt-3 text-sm text-ink">
                Thank you! Our team has recorded your request and will get in touch shortly. Meanwhile, you can create your free account or test the live sample menu.
              </p>
              <div class="mt-5 flex flex-wrap gap-3">
                <a routerLink="/staff/register" class="inline-flex h-10 items-center rounded-xl bg-marigold-400 px-4 text-xs font-extrabold text-forest-950">Create Free Account</a>
                <a routerLink="/h/hotel-sunrise" class="inline-flex h-10 items-center rounded-xl border border-line px-4 text-xs font-bold text-ink">Open Sample Menu</a>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" class="mt-6 space-y-4" novalidate>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="demo-contact-name" class="block text-sm font-semibold text-ink">Your Name *</label>
                  <input
                    id="demo-contact-name"
                    type="text"
                    formControlName="contact_name"
                    placeholder="e.g. Rajesh Sharma"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  />
                  @if (touchedInvalid('contact_name')) {
                    <p class="mt-1 text-xs font-semibold text-chili-600">Please enter your name.</p>
                  }
                </div>

                <div>
                  <label for="demo-business-name" class="block text-sm font-semibold text-ink">Restaurant / Hotel Name *</label>
                  <input
                    id="demo-business-name"
                    type="text"
                    formControlName="business_name"
                    placeholder="e.g. Spice Garden"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  />
                  @if (touchedInvalid('business_name')) {
                    <p class="mt-1 text-xs font-semibold text-chili-600">Please enter your business name.</p>
                  }
                </div>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="demo-contact-info" class="block text-sm font-semibold text-ink">Phone or Email *</label>
                  <input
                    id="demo-contact-info"
                    type="text"
                    formControlName="phone_or_email"
                    placeholder="+91 98... or you@hotel.in"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  />
                  @if (touchedInvalid('phone_or_email')) {
                    <p class="mt-1 text-xs font-semibold text-chili-600">Enter a valid phone number or email address.</p>
                  }
                </div>

                <div>
                  <label for="demo-city" class="block text-sm font-semibold text-ink">City</label>
                  <input
                    id="demo-city"
                    type="text"
                    formControlName="city"
                    placeholder="e.g. Jaipur"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="demo-type" class="block text-sm font-semibold text-ink">Business Type</label>
                  <select
                    id="demo-type"
                    formControlName="business_type"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  >
                    <option value="restaurant">Restaurant / Family Dining</option>
                    <option value="cafe">Café / Bakery</option>
                    <option value="dhaba">Dhaba / Highway Eatery</option>
                    <option value="hotel">Hotel / Resort</option>
                    <option value="other">Other Food Business</option>
                  </select>
                </div>

                <div>
                  <label for="demo-tables" class="block text-sm font-semibold text-ink">Approximate Tables</label>
                  <input
                    id="demo-tables"
                    type="number"
                    min="1"
                    max="1000"
                    formControlName="tables_count"
                    placeholder="e.g. 12"
                    class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label for="demo-message" class="block text-sm font-semibold text-ink">Message (Optional)</label>
                <textarea
                  id="demo-message"
                  rows="3"
                  formControlName="message"
                  placeholder="Share any questions about QR menus, split billing, or staff training..."
                  class="mt-1.5 w-full rounded-2xl border border-line bg-paper p-3.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
                ></textarea>
              </div>

              <label class="flex items-start gap-2.5 text-xs text-muted">
                <input type="checkbox" formControlName="consent" class="mt-0.5 h-4 w-4 rounded accent-forest-900" />
                <span>
                  I agree to be contacted regarding my demo request in accordance with the
                  <a routerLink="/privacy" class="font-bold text-forest-800 underline">Privacy Policy</a>.
                </span>
              </label>
              @if (touchedInvalid('consent')) {
                <p class="text-xs font-semibold text-chili-600">Consent is required to submit a demo request.</p>
              }

              @if (error()) {
                <p class="rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p>
              }

              <button
                type="submit"
                [disabled]="submitting()"
                class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-sm font-extrabold text-forest-950 transition hover:bg-marigold-300 disabled:opacity-60"
              >
                @if (submitting()) {
                  <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Submitting...
                } @else {
                  Request Demo <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
                }
              </button>
            </form>
          }
        </div>

        <!-- Live Sandbox Preview Card -->
        <aside class="space-y-5">
          <div class="rounded-3xl bg-forest-900 p-6 text-white sm:p-7">
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-marigold-300">
              <i class="fa-solid fa-flask" aria-hidden="true"></i> Live Sample Sandbox
            </span>
            <h2 class="mt-4 font-display text-2xl font-extrabold">Try the Customer Menu Now</h2>
            <p class="mt-2 text-sm leading-relaxed text-white/80">
              Explore our isolated sample restaurant (<strong>Hotel Sunrise</strong>) with dummy dishes, Half/Full portions, Veg/Non-Veg filters, and cart flow. No production restaurant data or real payments are processed.
            </p>
            <div class="mt-6 flex flex-col gap-2.5">
              <a
                routerLink="/h/hotel-sunrise"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-marigold-400 px-5 text-sm font-extrabold text-forest-950 hover:bg-marigold-300"
              >
                <i class="fa-solid fa-utensils" aria-hidden="true"></i> Open Sample Menu
              </a>
              <a
                routerLink="/hotel/hotel-sunrise"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white hover:bg-white/20"
              >
                View Sample Hotel Profile
              </a>
            </div>
          </div>

          <div class="rounded-3xl border border-line bg-white p-6">
            <h3 class="font-display text-lg font-extrabold text-ink">What happens during a demo?</h3>
            <ul class="mt-4 space-y-3 text-sm text-muted">
              <li class="flex items-start gap-2.5"><i class="fa-solid fa-1 mt-1 text-xs font-bold text-forest-800" aria-hidden="true"></i><span>Walk through guest QR ordering and multi-person split bills</span></li>
              <li class="flex items-start gap-2.5"><i class="fa-solid fa-2 mt-1 text-xs font-bold text-forest-800" aria-hidden="true"></i><span>See live Counter &amp; Kitchen order tickets and PDF invoicing</span></li>
              <li class="flex items-start gap-2.5"><i class="fa-solid fa-3 mt-1 text-xs font-bold text-forest-800" aria-hidden="true"></i><span>Help you launch your Free Starter account on the call</span></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class PublicDemoComponent implements OnInit {
  readonly lang = inject(LanguageService);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly leads = inject(PublicLeadsService);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);

  readonly submitting = signal(false);
  readonly error = signal('');
  readonly submittedRef = signal('');

  readonly form = this.fb.nonNullable.group({
    contact_name: ['', [Validators.required, Validators.maxLength(80)]],
    business_name: ['', [Validators.required, Validators.maxLength(120)]],
    phone_or_email: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(120)]],
    city: ['', [Validators.maxLength(80)]],
    business_type: ['restaurant'],
    tables_count: [null as number | null],
    message: ['', [Validators.maxLength(2000)]],
    consent: [false, [Validators.requiredTrue]],
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Book a Demo | Book Your Order — Live Walkthrough & Sandbox',
      description: 'Request a guided demo of Book Your Order QR ordering & restaurant software, or try the live sample customer menu.',
      path: '/demo',
    });
    this.analytics.track('demo_view');

    const tablesParam = Number(this.route.snapshot.queryParamMap.get('tables'));
    if (Number.isFinite(tablesParam) && tablesParam > 0) {
      this.form.patchValue({ tables_count: tablesParam });
    }
  }

  touchedInvalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.dirty || c.touched);
  }

  async submit(): Promise<void> {
    if (this.submitting() || this.submittedRef()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please complete all required fields and accept consent.');
      return;
    }

    this.submitting.set(true);
    this.error.set('');
    const v = this.form.getRawValue();
    try {
      const res = await this.leads.submitDemoRequest({
        business_name: v.business_name.trim(),
        contact_name: v.contact_name.trim(),
        phone_or_email: v.phone_or_email.trim(),
        city: v.city.trim() || undefined,
        business_type: v.business_type,
        tables_count: v.tables_count,
        message: v.message.trim() || undefined,
        source: 'landing_demo',
        consent: v.consent,
      });
      this.submittedRef.set(res.reference_no || 'DEMO');
    } catch (err) {
      this.error.set((err as Error).message || 'Unable to submit demo request right now.');
    } finally {
      this.submitting.set(false);
    }
  }
}
