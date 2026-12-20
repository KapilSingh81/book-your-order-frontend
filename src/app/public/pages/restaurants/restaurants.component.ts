import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpService } from '../../../features/shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../features/shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../features/shared/services/language.service';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { ThemeService } from '../../../features/shared/services/theme.service';

interface DirectoryHotel {
  hotel_slug: string;
  hotel_name: string;
  city: string;
  tagline: string | null;
  hotel_address: string;
  logo: string | null;
  cover_image: string | null;
  google_rating: number;
  dish_count: number;
}

@Component({
  selector: 'app-public-restaurants',
  imports: [RouterLink],
  template: `
    <section class="relative isolate overflow-hidden bg-forest-900 py-16 text-white sm:py-20">
      <img src="images/banners/indian-food.webp" width="1600" height="992" alt="" fetchpriority="high" class="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover" />
      <div class="pointer-events-none absolute inset-0 -z-10 bg-forest-950/80" aria-hidden="true"></div>
      <div class="mx-auto max-w-5xl px-4 text-center sm:px-8">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-marigold-300">
          <i class="fa-solid fa-store" aria-hidden="true"></i>
          {{ lang.t('Partner Restaurant Directory', 'पार्टनर रेस्तरां डायरेक्टरी') }}
        </span>
        <h1 class="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          {{ lang.t('Discover Restaurants & Preview Menus', 'रेस्तरां खोजें और लाइव मेनू देखें') }}
        </h1>
        <p class="mx-auto mt-3 max-w-2xl text-white/75">
          {{ lang.t(
            'Browse active restaurants on Book Your Order, inspect their menus, or scan the table QR when dining in.',
            'Book Your Order पर सक्रिय रेस्तरां देखें, मेनू जांचें, या टेबल पर QR स्कैन करके ऑर्डर करें।'
          ) }}
        </p>

        <form (submit)="search($event)" class="mx-auto mt-7 flex max-w-2xl flex-col gap-2.5 sm:flex-row">
          <label for="dir-search" class="sr-only">Search restaurant name or city</label>
          <input
            id="dir-search"
            type="search"
            [value]="q()"
            (input)="q.set($any($event.target).value)"
            placeholder="Search restaurant name or city..."
            class="h-12 shrink-0 rounded-2xl bg-white px-4 text-sm text-ink outline-none sm:min-w-0 sm:flex-1 sm:shrink"
          />
          <label for="dir-sort" class="sr-only">Sort restaurants</label>
          <select
            id="dir-sort"
            [value]="sort()"
            (change)="sort.set($any($event.target).value); load()"
            class="h-12 rounded-2xl bg-white px-4 text-sm font-semibold text-ink outline-none"
          >
            <option value="rating">{{ lang.t('Top Rated') }}</option>
            <option value="name">{{ lang.t('Name (A-Z)') }}</option>
          </select>
          <button type="submit" class="h-12 rounded-2xl bg-marigold-400 px-6 font-display font-extrabold text-forest-950 hover:bg-marigold-300">
            {{ lang.t('Search') }}
          </button>
        </form>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display text-2xl font-extrabold">{{ lang.t('Featured Hotels') }}</h2>
        <a routerLink="/staff/register" class="text-sm font-bold text-forest-800 hover:underline">
          Own a restaurant? List yours free &rarr;
        </a>
      </div>

      @if (loading()) {
        <p class="mt-10 text-center text-muted"><i class="fa-solid fa-circle-notch fa-spin mr-2" aria-hidden="true"></i>Loading restaurants...</p>
      } @else {
        <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (h of hotels(); track h.hotel_slug) {
            <article class="flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
              <div class="relative h-40 bg-forest-900/10">
                @if (h.cover_image) {
                  <img [src]="api.fileUrl(h.cover_image)" alt="{{ h.hotel_name }}" loading="lazy" class="h-full w-full object-cover" />
                } @else {
                  <div class="grid h-full place-items-center bg-gradient-to-br from-forest-900 to-forest-700 text-white/80">
                    <img [src]="api.fileUrl(h.logo) || 'images/logo.svg'" alt="" class="h-16 w-16 rounded-2xl object-contain" />
                  </div>
                }
                @if (+(h.google_rating || 0) > 0) {
                  <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-ink shadow">
                    <i class="fa-solid fa-star text-marigold-500" aria-hidden="true"></i> {{ h.google_rating }}
                  </span>
                }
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
            <p class="col-span-full rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">
              No restaurants matched your search.
            </p>
          }
        </div>
      }
    </section>
  `,
})
export class PublicRestaurantsComponent implements OnInit {
  readonly api = inject(HttpService);
  readonly lang = inject(LanguageService);
  private readonly theme = inject(ThemeService);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);

  readonly q = signal('');
  readonly sort = signal('rating');
  readonly hotels = signal<DirectoryHotel[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.theme.reset();
    this.seo.update({
      title: 'Partner Restaurants | Book Your Order Directory',
      description: 'Discover partner restaurants, cafés, dhabas, and hotels on Book Your Order and preview live digital menus.',
      path: '/restaurants',
    });
    this.analytics.track('restaurants_view');
    void this.load();
  }

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const rows = await this.api.get<DirectoryHotel[]>(API_CONSTANT.publicHotels, { q: this.q(), sort: this.sort() });
      this.hotels.set(Array.isArray(rows) ? rows : []);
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
}
