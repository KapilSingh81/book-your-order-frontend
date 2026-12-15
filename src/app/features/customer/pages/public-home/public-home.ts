import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { ThemeService } from '../../../shared/services/theme.service';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { PlatformService } from '../../../shared/services/platform.service';

interface PublicHotel {
  hotel_slug: string;
  hotel_name: string;
  city: string;
  tagline: string | null;
  hotel_address: string;
  logo: string | null;
  cover_image: string | null;
  google_rating: number;
  google_reviews_count: number;
  dish_count: number;
}

@Component({
  selector: 'app-public-home',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-paper text-ink">
      <header class="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <a routerLink="/" class="flex items-center gap-2.5">
            <img src="images/logo.svg" alt="" class="h-9 w-9" width="36" height="36" />
            <span class="font-display text-lg font-extrabold">{{ platform.brandName() }}</span>
          </a>
          <div class="flex items-center gap-2">
            <button type="button" (click)="lang.toggle()" class="h-9 rounded-full bg-paper px-3 text-xs font-bold hover:bg-line">
              {{ lang.lang() === 'en' ? 'हिंदी' : 'EN' }}
            </button>
            <a routerLink="/guide" class="hidden h-9 items-center rounded-full px-3 text-sm font-semibold hover:bg-paper sm:inline-flex">{{ lang.t('Guide') }}</a>
            <button type="button" (click)="showSupport.set(!showSupport())" class="hidden h-9 items-center rounded-full px-3 text-sm font-semibold hover:bg-paper sm:inline-flex">{{ lang.t('Support & Feedback') }}</button>
            <a routerLink="/staff/login" class="inline-flex h-10 items-center rounded-full bg-forest-900 px-4 text-sm font-bold text-white hover:bg-forest-800">{{ lang.t('Hotel Login') }}</a>
          </div>
        </div>
      </header>

      <section class="bg-forest-900 py-14 text-white">
        <div class="mx-auto max-w-5xl px-4 text-center sm:px-8">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold">
            <i class="fa-solid fa-qrcode text-marigold-400"></i>
            {{ lang.t('Scan. Order. Split Bills. Track Live.', 'स्कैन करें। ऑर्डर करें। बिल बांटें। लाइव ट्रैक करें।') }}
          </span>
          <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
            {{ lang.t('Discover Restaurants & Dine Smart', 'रेस्तरां खोजें और स्मार्ट डाइनिंग करें') }}
          </h1>
          <p class="mx-auto mt-3 max-w-2xl text-white/75">
            {{ lang.t('Browse rated partner hotels, preview live menus, or scan the QR at your table to place an order.', 'बेहतरीन होटलों का मेनू देखें, या टेबल पर QR स्कैन करके तुरंत ऑर्डर करें।') }}
          </p>
          <form (submit)="search($event)" class="mx-auto mt-7 flex max-w-2xl flex-col gap-2.5 sm:flex-row">
            <input
              type="search"
              [value]="q()"
              (input)="q.set($any($event.target).value)"
              placeholder="Search restaurant name or city..."
              class="h-12 flex-1 rounded-2xl bg-white px-4 text-sm text-ink outline-none"
            />
            <select [value]="sort()" (change)="sort.set($any($event.target).value); load()" class="h-12 rounded-2xl bg-white px-4 text-sm font-semibold text-ink outline-none">
              <option value="rating">{{ lang.t('Top Rated') }}</option>
              <option value="name">{{ lang.t('Name (A-Z)') }}</option>
            </select>
            <button type="submit" class="h-12 rounded-2xl bg-marigold-400 px-6 font-display font-extrabold text-forest-950 hover:bg-marigold-300">{{ lang.t('Search') }}</button>
          </form>
        </div>
      </section>

      @if (showSupport()) {
        <section class="mx-auto mt-6 max-w-3xl px-4 sm:px-8">
          <form (submit)="sendSupport($event)" class="space-y-3 rounded-3xl border border-line bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <h2 class="font-display text-xl font-extrabold">Contact Platform Support</h2>
              <button type="button" (click)="showSupport.set(false)" class="text-sm font-bold text-muted">Close</button>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <input type="text" required placeholder="Your name" [value]="sup().name" (input)="setSup('name', $any($event.target).value)" class="h-11 rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
              <input type="text" placeholder="Phone or email" [value]="sup().contact" (input)="setSup('contact', $any($event.target).value)" class="h-11 rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
            </div>
            <input type="text" required placeholder="Subject" [value]="sup().subject" (input)="setSup('subject', $any($event.target).value)" class="h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
            <textarea rows="3" required placeholder="Describe how we can improve or help..." [value]="sup().desc" (input)="setSup('desc', $any($event.target).value)" class="w-full rounded-2xl border border-line bg-paper p-3 text-sm outline-none"></textarea>
            <button type="submit" class="h-11 rounded-2xl bg-forest-900 px-6 text-sm font-bold text-white">Submit Ticket</button>
          </form>
        </section>
      }

      <main class="mx-auto max-w-7xl px-4 py-10 sm:px-8">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-display text-2xl font-extrabold">{{ lang.t('Featured Hotels') }}</h2>
          <a routerLink="/staff/register" class="text-sm font-bold text-forest-800 hover:underline">Own a restaurant? Register free &rarr;</a>
        </div>

        @if (loading()) {
          <p class="mt-10 text-center text-muted"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Loading hotels...</p>
        } @else {
          <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            @for (h of hotels(); track h.hotel_slug) {
              <article class="flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
                <div class="relative h-40 bg-forest-900/10">
                  @if (h.cover_image) {
                    <img [src]="api.fileUrl(h.cover_image)" alt="" class="h-full w-full object-cover" />
                  } @else {
                    <div class="grid h-full place-items-center bg-gradient-to-br from-forest-900 to-forest-700 text-white/80">
                      <img [src]="api.fileUrl(h.logo) || 'images/logo.svg'" alt="" class="h-16 w-16 rounded-2xl object-contain" />
                    </div>
                  }
                  <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-ink shadow">
                    <i class="fa-solid fa-star text-marigold-500"></i> {{ h.google_rating }}
                  </span>
                </div>
                <div class="flex flex-1 flex-col p-5">
                  <h3 class="font-display text-xl font-extrabold">{{ h.hotel_name }}</h3>
                  <p class="mt-0.5 text-xs font-semibold text-forest-700">{{ h.city || h.hotel_address }}</p>
                  @if (h.tagline) { <p class="mt-2 line-clamp-2 text-sm text-muted">{{ h.tagline }}</p> }
                  <div class="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span class="text-xs text-muted">{{ h.dish_count }} dishes</span>
                    <div class="flex gap-2">
                      <a [routerLink]="['/hotel', h.hotel_slug]" class="inline-flex h-9 items-center rounded-xl border border-line px-3 text-xs font-bold hover:bg-paper">{{ lang.t('Details') }}</a>
                      <a [routerLink]="['/h', h.hotel_slug]" class="inline-flex h-9 items-center rounded-xl bg-marigold-400 px-3.5 text-xs font-extrabold text-forest-950 hover:bg-marigold-300">{{ lang.t('Open Menu') }}</a>
                    </div>
                  </div>
                </div>
              </article>
            } @empty {
              <p class="col-span-full rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No hotels matched your search.</p>
            }
          </div>
        }
      </main>
    </div>
  `,
})
export class PublicHome implements OnInit {
  readonly api = inject(HttpService);
  readonly lang = inject(LanguageService);
  readonly platform = inject(PlatformService);
  private readonly theme = inject(ThemeService);
  private readonly notify = inject(NotificationService);

  readonly q = signal('');
  readonly sort = signal('rating');
  readonly hotels = signal<PublicHotel[]>([]);
  readonly loading = signal(true);
  readonly showSupport = signal(false);
  readonly sup = signal({ name: '', contact: '', subject: '', desc: '' });

  ngOnInit(): void {
    this.theme.reset();
    void this.load();
  }

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const rows = await this.api.get<PublicHotel[]>(API_CONSTANT.publicHotels, { q: this.q(), sort: this.sort() });
      this.hotels.set(rows);
    } catch {
      this.hotels.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  search(e: Event): void {
    e.preventDefault();
    void this.load();
  }

  setSup(k: 'name' | 'contact' | 'subject' | 'desc', v: string): void {
    this.sup.update((s) => ({ ...s, [k]: v }));
  }

  async sendSupport(e: Event): Promise<void> {
    e.preventDefault();
    const s = this.sup();
    try {
      await this.api.post(API_CONSTANT.publicSupport, {
        contact_name: s.name, contact_info: s.contact, subject: s.subject, description: s.desc,
      });
      this.notify.success('Support ticket submitted. Our team will reach out.', 'Submitted');
      this.sup.set({ name: '', contact: '', subject: '', desc: '' });
      this.showSupport.set(false);
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }
}
