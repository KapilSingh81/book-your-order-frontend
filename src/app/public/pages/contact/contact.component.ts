import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { PublicLeadsService } from '../../services/public-leads.service';

@Component({
  selector: 'app-public-contact',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="bg-forest-900 py-14 text-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-marigold-300">
          {{ lang.t('Sales & Support', 'संपर्क और सहायता') }}
        </span>
        <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          {{ lang.t('Get in touch with Book Your Order.', 'Book Your Order टीम से संपर्क करें।') }}
        </h1>
        <p class="mt-3 max-w-2xl text-white/80">
          {{ lang.t(
            'Questions about onboarding, subscription plans, multi-outlet setups, or technical support? Send us a message below.',
            'ऑनबोर्डिंग, प्लान, या तकनीकी सहायता के बारे में कोई सवाल है? नीचे संदेश भेजें।'
          ) }}
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div class="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 class="font-display text-2xl font-extrabold text-ink">Send a Support or Sales Enquiry</h2>
          <p class="mt-1 text-sm text-muted">Tickets are routed directly to our platform administration dashboard.</p>

          @if (submitted()) {
            <div class="mt-6 rounded-2xl border border-leaf/30 bg-leaf/10 p-6" role="status">
              <h3 class="font-display text-lg font-extrabold text-ink">Enquiry Submitted</h3>
              <p class="mt-2 text-sm text-ink">Thank you for reaching out. Our team has logged your enquiry and will respond using the contact details you provided.</p>
              <button type="button" (click)="reset()" class="mt-4 inline-flex h-10 items-center rounded-xl bg-forest-900 px-4 text-xs font-bold text-white">
                Send Another Message
              </button>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" class="mt-6 space-y-4" novalidate>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="c-name" class="block text-sm font-semibold text-ink">Your Name *</label>
                  <input id="c-name" type="text" formControlName="contact_name" placeholder="Your full name" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
                </div>
                <div>
                  <label for="c-info" class="block text-sm font-semibold text-ink">Phone or Email *</label>
                  <input id="c-info" type="text" formControlName="contact_info" placeholder="+91... or name@domain.com" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
                </div>
              </div>

              <div>
                <label for="c-subject" class="block text-sm font-semibold text-ink">Subject *</label>
                <input id="c-subject" type="text" formControlName="subject" placeholder="e.g. Onboarding help / Plan upgrade / Support" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
              </div>

              <div>
                <label for="c-desc" class="block text-sm font-semibold text-ink">Message *</label>
                <textarea id="c-desc" rows="4" formControlName="description" placeholder="Tell us about your restaurant or how we can help..." class="mt-1.5 w-full rounded-2xl border border-line bg-paper p-3.5 text-sm outline-none focus:border-forest-700 focus:bg-white"></textarea>
              </div>

              @if (error()) {
                <p class="rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p>
              }

              <button
                type="submit"
                [disabled]="submitting()"
                class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-sm font-extrabold text-forest-950 transition hover:bg-marigold-300 disabled:opacity-60"
              >
                @if (submitting()) { <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Sending... } @else { Submit Enquiry }
              </button>
            </form>
          }
        </div>

        <aside class="space-y-5">
          <div class="rounded-3xl border border-line bg-white p-6">
            <h3 class="font-display text-lg font-extrabold text-ink">Quick Self-Service Links</h3>
            <ul class="mt-4 space-y-3 text-sm">
              <li>
                <a routerLink="/demo" class="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 font-semibold text-ink hover:bg-line">
                  <span><i class="fa-regular fa-calendar-check mr-2 text-forest-800" aria-hidden="true"></i>Book a Guided Demo</span>
                  <i class="fa-solid fa-arrow-right text-xs text-muted" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a routerLink="/guide" class="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 font-semibold text-ink hover:bg-line">
                  <span><i class="fa-solid fa-book-open mr-2 text-forest-800" aria-hidden="true"></i>Read English / हिंदी Guide</span>
                  <i class="fa-solid fa-arrow-right text-xs text-muted" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a routerLink="/staff/register" class="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 font-semibold text-ink hover:bg-line">
                  <span><i class="fa-solid fa-store mr-2 text-forest-800" aria-hidden="true"></i>Register Restaurant Free</span>
                  <i class="fa-solid fa-arrow-right text-xs text-muted" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>

          <div class="rounded-3xl border border-line bg-white p-6">
            <h3 class="font-display text-lg font-extrabold text-ink">Already a Partner Hotel?</h3>
            <p class="mt-2 text-sm text-muted">Sign in to your staff portal to manage live orders, update menus, or raise a priority support ticket from inside your dashboard.</p>
            <a routerLink="/staff/login" class="mt-4 inline-flex h-10 items-center rounded-xl bg-forest-900 px-4 text-xs font-bold text-white hover:bg-forest-800">
              Staff / Owner Sign In &rarr;
            </a>
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class PublicContactComponent implements OnInit {
  readonly lang = inject(LanguageService);
  private readonly fb = inject(FormBuilder);
  private readonly leads = inject(PublicLeadsService);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);

  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    contact_name: ['', [Validators.required, Validators.maxLength(80)]],
    contact_info: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(120)]],
    subject: ['', [Validators.required, Validators.maxLength(140)]],
    description: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Contact | Book Your Order — Sales & Support Enquiry',
      description: 'Contact Book Your Order for product demos, plan enquiries, or technical support.',
      path: '/contact',
    });
    this.analytics.track('contact_view');
  }

  reset(): void {
    this.submitted.set(false);
    this.form.reset();
  }

  async submit(): Promise<void> {
    if (this.submitting()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please fill in your name, contact details, subject, and message.');
      return;
    }

    this.submitting.set(true);
    this.error.set('');
    const v = this.form.getRawValue();
    try {
      await this.leads.submitSupport({
        contact_name: v.contact_name.trim(),
        contact_info: v.contact_info.trim(),
        subject: v.subject.trim(),
        description: v.description.trim(),
      });
      this.analytics.track('contact_submit');
      this.submitted.set(true);
    } catch (err) {
      this.error.set((err as Error).message || 'Could not submit your enquiry.');
    } finally {
      this.submitting.set(false);
    }
  }
}
