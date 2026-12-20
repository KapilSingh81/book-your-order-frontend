import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { LanguageService } from '../../../shared/services/language.service';
import { SeoService } from '../../../shared/services/seo.service';

@Component({
  selector: 'app-hotel-details',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="min-h-screen bg-paper text-ink">
      <header class="border-b border-line bg-white">
        <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-8">
          <a routerLink="/restaurants" class="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold text-forest-900"><i class="fa-solid fa-arrow-left"></i> {{ lang.t('All Hotels') }}</a>
          <div class="flex min-w-0 items-center gap-2">
            <button type="button" (click)="lang.toggle()" class="h-9 shrink-0 rounded-full bg-paper px-3 text-xs font-bold hover:bg-line">
              {{ lang.lang() === 'en' ? 'हिंदी' : 'EN' }}
            </button>
            <a [routerLink]="['/h', menu.slug()]" class="inline-flex h-10 min-w-0 items-center gap-2 rounded-full bg-marigold-400 px-4 text-sm font-extrabold text-forest-950 sm:px-5"><span class="truncate">{{ lang.t('Open Interactive Menu') }}</span></a>
          </div>
        </div>
      </header>

      @if (menu.loaded()) {
        <main class="mx-auto max-w-5xl px-4 py-8 sm:px-8">
          <section class="overflow-hidden rounded-3xl border border-line bg-white">
            @if (menu.coverImageOf()) {
              <img [src]="menu.coverImageOf()" alt="" class="h-56 w-full object-cover" />
            }
            <div class="p-6 sm:p-8">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div class="flex min-w-0 items-center gap-4">
                  <img [src]="menu.logoOf()" alt="" class="h-16 w-16 shrink-0 rounded-2xl bg-paper object-contain p-1" />
                  <div>
                    <h1 class="break-words font-display text-2xl font-extrabold sm:text-3xl">{{ menu.hotel().name }}</h1>
                    <p class="text-sm text-muted">{{ menu.hotel().address }}@if (menu.hotel().city) { , {{ menu.hotel().city }} }</p>
                    <p class="mt-1 text-sm font-semibold text-forest-800">{{ menu.hotel().phone }}</p>
                  </div>
                </div>
                @if (+(menu.hotel().googleRating || 0) > 0) {
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-marigold-300/40 px-4 py-1.5 text-sm font-extrabold text-forest-950">
                    <i class="fa-solid fa-star text-marigold-500"></i> {{ menu.hotel().googleRating }}
                  </span>
                }
              </div>
              <p class="mt-5 rounded-2xl bg-forest-900/5 px-4 py-3 text-sm text-forest-900">
                <i class="fa-solid fa-qrcode mr-2 text-marigold-500"></i>{{ lang.t('Visit the restaurant and scan the QR code on your table to place an order.') }}
              </p>
            </div>
          </section>

          <section class="mt-8">
            <h2 class="font-display text-2xl font-extrabold">{{ lang.t('Menu Preview') }} ({{ menu.dishes().length }})</h2>
            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              @for (d of menu.dishes(); track d.id) {
                <div class="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
                  <div class="min-w-0">
                    <p class="font-bold">{{ d.name }}</p>
                    <p class="truncate text-xs text-muted">{{ d.desc }}</p>
                  </div>
                  <span class="shrink-0 font-display font-extrabold">{{ menu.priceFrom(d) | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</span>
                </div>
              }
            </div>
          </section>
        </main>
      } @else {
        <p class="py-20 text-center text-muted">Loading hotel details...</p>
      }
    </div>
  `,
})
export class HotelDetails implements OnInit {
  readonly menu = inject(MenuService);
  readonly api = inject(HttpService);
  readonly lang = inject(LanguageService);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  async ngOnInit(): Promise<void> {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    if (slug) {
      await this.menu.load(slug);
      const h = this.menu.hotel();
      if (h.name) {
        this.seo.update({
          title: `${h.name}${h.city ? ' (' + h.city + ')' : ''} | Book Your Order`,
          description: h.tagline || `Preview the digital menu and dining details for ${h.name} on Book Your Order.`,
          path: `/hotel/${slug}`,
          schema: {
            '@context': 'https://schema.org',
            '@type': 'Restaurant',
            name: h.name,
            address: h.address,
            telephone: h.phone,
            url: `https://bookyourorder.devtoolshub.co.in/hotel/${slug}`,
          },
        });
      }
    }
  }
}
