import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../../shared/CONSTANT/API_CONSTANT';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { GuestService } from '../../services/guest.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { LanguageService } from '../../../shared/services/language.service';

interface ComplaintItem {
  pk_complaint_id: number;
  category: string;
  rating: number | null;
  message: string;
  status: string;
  resolution_note: string | null;
  createdAt: string;
}

@Component({
  selector: 'app-customer-support',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="mx-auto max-w-3xl px-4 py-8 sm:px-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-3xl font-extrabold">{{ lang.t('Support & Feedback') }}</h1>
          <p class="mt-1 text-muted">{{ menu.hotel().name }} &middot; Share your experience or raise an issue.</p>
        </div>
        <a [routerLink]="menu.base()" class="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold hover:bg-paper">
          <i class="fa-solid fa-arrow-left text-xs" aria-hidden="true"></i> Back
        </a>
      </div>

      <form (submit)="submit($event)" class="mt-6 space-y-4 rounded-3xl border border-line bg-white p-6">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="text-sm font-semibold">Category</span>
            <select [value]="category()" (change)="category.set($any($event.target).value)" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-3 text-sm outline-none focus:border-forest-700">
              <option value="food_quality">Food Quality</option>
              <option value="service_delay">Service Delay</option>
              <option value="billing">Billing / Payment</option>
              <option value="cleanliness">Cleanliness</option>
              <option value="app_issue">App / QR Issue</option>
              <option value="other">Other / General Feedback</option>
            </select>
          </label>
          <div>
            <span id="cs-rating-label" class="block text-sm font-semibold">Rating (1 to 5)</span>
            <div class="mt-1.5 flex gap-2" role="group" aria-labelledby="cs-rating-label">
              @for (n of [1, 2, 3, 4, 5]; track n) {
                <button type="button" (click)="rating.set(n)" [attr.aria-label]="n + (n === 1 ? ' star' : ' stars')" [attr.aria-pressed]="rating() === n" class="grid h-11 w-11 place-items-center rounded-2xl border text-sm font-bold transition" [class]="rating() >= n ? 'border-marigold-500 bg-marigold-400 text-forest-950' : 'border-line bg-paper text-muted'">
                  <i class="fa-solid fa-star" aria-hidden="true"></i>
                </button>
              }
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="text-sm font-semibold">Your Name</span>
            <input type="text" maxlength="60" [value]="name()" (input)="name.set($any($event.target).value)" placeholder="Optional" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
          </label>
          <label class="block">
            <span class="text-sm font-semibold">Phone (optional)</span>
            <input type="tel" maxlength="20" [value]="phone()" (input)="phone.set($any($event.target).value)" placeholder="For follow-up" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
          </label>
        </div>

        <label class="block">
          <span class="text-sm font-semibold">Message</span>
          <textarea rows="3" maxlength="1000" [value]="message()" (input)="message.set($any($event.target).value)" placeholder="Tell us what went well or what needs fixing..." class="mt-1.5 w-full rounded-2xl border border-line bg-paper p-4 text-sm outline-none focus:border-forest-700 focus:bg-white"></textarea>
        </label>

        <button type="submit" [disabled]="saving()" class="inline-flex h-12 items-center gap-2 rounded-2xl bg-forest-900 px-7 font-display font-bold text-white hover:bg-forest-800 disabled:opacity-60">
          {{ saving() ? 'Submitting...' : 'Submit Feedback' }}
        </button>
      </form>

      <section class="mt-8">
        <h2 class="font-display text-xl font-extrabold">Your submitted feedback</h2>
        <div class="mt-3 space-y-3">
          @for (c of list(); track c.pk_complaint_id) {
            <article class="rounded-2xl border border-line bg-white p-4 text-sm">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold capitalize">{{ c.category.replace('_', ' ') }} @if (c.rating) { · {{ c.rating }} ★ }</span>
                <span class="rounded-full px-3 py-0.5 text-xs font-bold uppercase" [class]="c.status === 'resolved' ? 'bg-leaf/15 text-leaf' : 'bg-marigold-300/40 text-forest-950'">{{ c.status }}</span>
              </div>
              <p class="mt-2 text-ink">{{ c.message }}</p>
              @if (c.resolution_note) {
                <p class="mt-2 rounded-xl bg-paper px-3 py-2 text-xs text-forest-800"><b>Hotel reply:</b> {{ c.resolution_note }}</p>
              }
              <p class="mt-2 text-xs text-muted">{{ c.createdAt | date: 'd MMM y, h:mm a' }}</p>
            </article>
          } @empty {
            <p class="rounded-2xl border border-dashed border-line bg-white p-6 text-center text-sm text-muted">No feedback submitted from this device yet.</p>
          }
        </div>
      </section>
    </div>
  `,
})
export class CustomerSupport implements OnInit {
  private readonly api = inject(HttpService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly cart = inject(CartService);
  private readonly me = inject(GuestService);
  private readonly notify = inject(NotificationService);

  readonly category = signal('food_quality');
  readonly rating = signal(5);
  readonly name = signal(this.me.guest().name);
  readonly phone = signal('');
  readonly message = signal('');
  readonly saving = signal(false);
  readonly list = signal<ComplaintItem[]>([]);

  ngOnInit(): void {
    void this.loadMine();
  }

  async loadMine(): Promise<void> {
    if (!this.menu.slug()) return;
    try {
      const rows = await this.api.get<ComplaintItem[]>(
        apiUrl(API_CONSTANT.publicMyComplaints, { slug: this.menu.slug() }),
        { client_id: this.me.guest().id },
      );
      this.list.set(rows);
    } catch { /* ignore */ }
  }

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.message().trim() || this.saving()) return;
    this.saving.set(true);
    try {
      await this.api.post(apiUrl(API_CONSTANT.publicComplaint, { slug: this.menu.slug() }), {
        table: this.cart.table() || undefined,
        k: this.cart.token() || undefined,
        client_id: this.me.guest().id,
        customer_name: this.name() || 'Guest',
        customer_phone: this.phone(),
        category: this.category(),
        rating: this.rating(),
        message: this.message().trim(),
      });
      this.message.set('');
      this.notify.success('Thank you! Your feedback has been sent.', 'Submitted');
      await this.loadMine();
    } catch (err) {
      this.notify.error((err as Error).message);
    } finally {
      this.saving.set(false);
    }
  }
}
