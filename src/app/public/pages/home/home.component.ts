import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../features/shared/services/language.service';
import { SeoService } from '../../../features/shared/services/seo.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';
import { HttpService } from '../../../features/shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../features/shared/CONSTANT/API_CONSTANT';
import { PublicLeadsService } from '../../services/public-leads.service';
import { FeatureCardComponent } from '../../components/feature-card/feature-card.component';
import { PricingCardComponent } from '../../components/pricing-card/pricing-card.component';
import { QrCode } from '../../../features/staff/components/qr-code/qr-code';
import { ShareKitComponent } from '../../components/share-kit/share-kit.component';

interface PublicHotelPreview {
  hotel_slug: string;
  hotel_name: string;
  city: string;
  tagline: string | null;
  logo: string | null;
  cover_image: string | null;
  google_rating: number;
  dish_count: number;
}

@Component({
  selector: 'app-public-landing-home',
  imports: [RouterLink, CurrencyPipe, QrCode, FeatureCardComponent, PricingCardComponent, ShareKitComponent],
  template: `
    <!-- 1. HERO -->
    <section class="relative overflow-hidden bg-forest-900 text-white">
      <div class="relative z-10 mx-auto flex max-w-7xl items-center px-4 pb-10 pt-14 sm:px-8 lg:min-h-[640px] lg:py-20">
        <div class="min-w-0 lg:w-[52%]">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-marigold-300">
            <i class="fa-solid fa-qrcode" aria-hidden="true"></i>
            {{ lang.t('For Restaurants, Cafés, Dhabas & Hotels', 'रेस्तरां, कैफ़े, ढाबों और होटलों के लिए') }}
          </span>

          <h1 class="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {{ lang.t('Manage your restaurant smarter.', 'अपने रेस्तरां को स्मार्ट तरीके से चलाएं।') }}
          </h1>

          <p class="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {{ lang.t(
              'Digital menus, QR table ordering, multi-guest split bills, and live counter & kitchen management in one place. No app required for your diners.',
              'डिजिटल मेनू, QR टेबल ऑर्डरिंग, स्प्लिट बिल और लाइव काउंटर व किचन प्रबंधन एक ही जगह। ग्राहकों को कोई ऐप डाउनलोड नहीं करना पड़ता।'
            ) }}
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a
              routerLink="/staff/register"
              (click)="trackRegister('hero')"
              class="inline-flex h-12 items-center gap-2 rounded-2xl bg-marigold-400 px-6 font-display text-sm font-extrabold text-forest-950 shadow-sm transition hover:bg-marigold-300"
            >
              {{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }}
              <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
            </a>
            <a
              routerLink="/demo"
              class="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 font-display text-sm font-bold text-white transition hover:bg-white/20"
            >
              <i class="fa-regular fa-calendar-check" aria-hidden="true"></i>
              {{ lang.t('Book a Demo', 'डेमो बुक करें') }}
            </a>
            <a
              routerLink="/h/hotel-sunrise"
              class="inline-flex h-12 items-center gap-2 rounded-2xl px-3 text-sm font-bold text-marigold-300 underline decoration-marigold-300/40 underline-offset-4 hover:text-white"
            >
              {{ lang.t('Try Sample Menu', 'सैंपल मेनू देखें') }} &rarr;
            </a>
          </div>

          <ul class="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold text-white/80 sm:flex sm:flex-wrap sm:gap-x-6">
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-marigold-400" aria-hidden="true"></i>{{ lang.t('Free starter plan', 'मुफ़्त स्टार्टर प्लान') }}</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-marigold-400" aria-hidden="true"></i>{{ lang.t('Zero guest app install', 'बिना ऐप के ऑर्डर') }}</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-marigold-400" aria-hidden="true"></i>{{ lang.t('English & हिंदी ready', 'English और हिंदी सपोर्ट') }}</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-marigold-400" aria-hidden="true"></i>{{ lang.t('UPI / Cash & PDF bills', 'UPI / Cash व PDF बिल') }}</li>
          </ul>
        </div>
      </div>

      <!-- Banner: khana + table par rakha QR card. Phone par text ke neeche, laptop par daayin taraf -->
      <div class="relative h-96 sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
        <img
          src="images/banners/hero-thali.webp"
          srcset="images/banners/hero-thali-sm.webp 900w, images/banners/hero-thali.webp 1800w"
          sizes="(min-width: 1024px) 60vw, 100vw"
          width="1800"
          height="1013"
          [alt]="lang.t('Indian thali served on a restaurant table', 'रेस्तरां की टेबल पर परोसी गई भारतीय थाली')"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-900 via-transparent via-25% to-transparent lg:bg-gradient-to-r lg:via-forest-900/10 lg:via-45%" aria-hidden="true"></div>

        <!-- Asli, scan hone wala QR: sample menu kholta hai -->
        <div class="absolute bottom-6 right-4 w-40 sm:right-8 sm:w-48 lg:bottom-12 lg:right-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:w-56">
          <div class="rounded-2xl bg-forest-900 p-3 text-center shadow-2xl ring-1 ring-white/20 sm:p-4">
            <p class="font-display text-base font-extrabold leading-tight text-white sm:text-lg">{{ lang.t('Scan to order', 'स्कैन करें, ऑर्डर करें') }}</p>
            <app-qr-code [data]="sampleMenuUrl" [label]="lang.t('QR code that opens the sample menu', 'सैंपल मेनू खोलने वाला QR कोड')" class="mt-2.5 overflow-hidden rounded-xl" />
            <p class="mt-2.5 rounded-lg bg-marigold-400 py-1 font-display text-sm font-extrabold text-forest-950">{{ lang.t('Table') }} 4</p>
          </div>
          <div class="mx-auto h-2.5 w-[88%] rounded-b-lg bg-forest-950 shadow-[0_14px_18px_rgba(0,0,0,.55)]" aria-hidden="true"></div>
        </div>
      </div>
    </section>

    <!-- 1b. PRODUCT PREVIEW -->
    <section class="bg-white py-14 lg:py-16" aria-labelledby="preview-title">
      <div class="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div class="min-w-0">
          <h2 id="preview-title" class="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {{ lang.t('One order, three screens.', 'एक ऑर्डर, तीन स्क्रीन।') }}
          </h2>
          <p class="mt-3 text-muted">
            {{ lang.t(
              'The guest orders from the table QR, the counter and kitchen see it live, and the owner sees the sale. Switch tabs to see each side.',
              'ग्राहक टेबल QR से ऑर्डर करता है, काउंटर और किचन उसे लाइव देखते हैं, और मालिक को बिक्री दिखती है। हर स्क्रीन देखने के लिए टैब बदलें।'
            ) }}
          </p>
        </div>

        <!-- Real Interactive Product Preview Widget -->
        <div class="min-w-0 rounded-3xl border border-line bg-white p-4 text-ink shadow-xl sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div class="flex items-center gap-2">
              <img src="images/logo.svg" alt="" class="h-6 w-6" width="24" height="24" />
              <span class="font-display text-sm font-extrabold text-forest-950">Interactive Product Preview</span>
            </div>
            <div class="flex rounded-xl bg-paper p-1 text-xs font-bold" role="tablist" aria-label="Product screen preview">
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="previewTab() === 'guest'"
                (click)="previewTab.set('guest')"
                class="rounded-lg px-2.5 py-1 transition"
                [class]="previewTab() === 'guest' ? 'bg-forest-900 text-white' : 'text-muted hover:text-ink'"
              >
                Guest QR
              </button>
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="previewTab() === 'kitchen'"
                (click)="previewTab.set('kitchen')"
                class="rounded-lg px-2.5 py-1 transition"
                [class]="previewTab() === 'kitchen' ? 'bg-forest-900 text-white' : 'text-muted hover:text-ink'"
              >
                Counter
              </button>
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="previewTab() === 'owner'"
                (click)="previewTab.set('owner')"
                class="rounded-lg px-2.5 py-1 transition"
                [class]="previewTab() === 'owner' ? 'bg-forest-900 text-white' : 'text-muted hover:text-ink'"
              >
                Analytics
              </button>
            </div>
          </div>

          @if (previewTab() === 'guest') {
            <div class="mt-4 space-y-3">
              <div class="flex items-center justify-between rounded-2xl bg-forest-900 p-3.5 text-white">
                <div>
                  <p class="text-[11px] font-semibold text-white/70">Table 4 &middot; Guest Menu</p>
                  <p class="font-display text-base font-extrabold">Scan QR &rarr; Order in browser</p>
                </div>
                <span class="rounded-full bg-marigold-400 px-3 py-1 text-[11px] font-extrabold text-forest-950">My bill / Split</span>
              </div>
              <div class="flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
                <img src="images/dishes/paneer-butter-masala.webp" alt="" class="h-12 w-12 shrink-0 rounded-xl object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-bold">Paneer Butter Masala</p>
                  <p class="text-xs text-muted">Half / Full portions &middot; Veg</p>
                </div>
                <span class="rounded-xl bg-forest-900 px-3 py-1.5 text-xs font-bold text-white">Add +</span>
              </div>
              <div class="flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
                <img src="images/dishes/dal-makhani.webp" alt="" class="h-12 w-12 shrink-0 rounded-xl object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-bold">Dal Makhani + Butter Naan</p>
                  <p class="text-xs font-semibold text-leaf">Added to active dining bill</p>
                </div>
                <span class="rounded-xl bg-marigold-300/50 px-2.5 py-1 text-[11px] font-extrabold text-forest-950">Preparing</span>
              </div>
            </div>
          } @else if (previewTab() === 'kitchen') {
            <div class="mt-4 space-y-3">
              <div class="flex items-center justify-between rounded-2xl bg-paper p-3">
                <div>
                  <p class="text-xs font-extrabold text-forest-900">Live Counter &amp; Kitchen Board</p>
                  <p class="text-[11px] text-muted">Real-time SSE stream + sound + push alerts</p>
                </div>
                <span class="inline-flex items-center gap-1 rounded-full bg-leaf/15 px-2.5 py-1 text-[11px] font-bold text-leaf">
                  <span class="h-2 w-2 rounded-full bg-leaf"></span> Live
                </span>
              </div>
              <div class="grid gap-2.5 sm:grid-cols-2">
                <div class="rounded-2xl border border-line bg-white p-3">
                  <div class="flex items-center justify-between text-xs font-bold">
                    <span>Table 2 &middot; Seat 1</span>
                    <span class="rounded-full bg-marigold-300/50 px-2 py-0.5 text-[10px]">Placed</span>
                  </div>
                  <p class="mt-2 text-xs text-muted">1x Paneer Tikka (Half)<br />2x Butter Naan</p>
                  <div class="mt-2.5 rounded-lg bg-forest-900 py-1.5 text-center text-[11px] font-bold text-white">Move to Preparing &rarr;</div>
                </div>
                <div class="rounded-2xl border border-line bg-white p-3">
                  <div class="flex items-center justify-between text-xs font-bold">
                    <span>Table 5 &middot; Bill</span>
                    <span class="rounded-full bg-leaf/15 px-2 py-0.5 text-[10px] text-leaf">UPI / Cash</span>
                  </div>
                  <p class="mt-2 text-xs text-muted">2 guests split on same table &middot; GST &amp; PDF invoice</p>
                  <div class="mt-2.5 rounded-lg bg-paper py-1.5 text-center text-[11px] font-bold text-forest-900">Settle &amp; Print</div>
                </div>
              </div>
            </div>
          } @else {
            <div class="mt-4 space-y-3">
              <div class="grid grid-cols-2 gap-2.5">
                <div class="rounded-2xl border border-line bg-paper p-3">
                  <p class="text-[11px] font-semibold text-muted">Date-Range Revenue</p>
                  <p class="mt-1 font-display text-lg font-extrabold text-forest-900">Live KPIs</p>
                  <p class="text-[11px] font-semibold text-leaf">Period comparison %</p>
                </div>
                <div class="rounded-2xl border border-line bg-paper p-3">
                  <p class="text-[11px] font-semibold text-muted">Plan Capacity</p>
                  <p class="mt-1 font-display text-lg font-extrabold text-forest-900">Staff &middot; Tables</p>
                  <p class="text-[11px] text-muted">Menu item usage bar</p>
                </div>
              </div>
              <div class="rounded-2xl border border-line bg-white p-3">
                <p class="text-xs font-bold text-ink">Dynamic Hotel Studio</p>
                <p class="mt-1 text-xs text-muted">Customize order stages, brand colors, tax rates, payment methods, and guest edit/cancel rules anytime.</p>
              </div>
            </div>
          }

          <div class="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
            <span>{{ lang.t('Representative UI of live modules', 'मौजूदा सिस्टम का लाइव प्रीव्यू') }}</span>
            <a routerLink="/features" class="font-bold text-forest-800 hover:underline">{{ lang.t('Explore all features', 'सभी फीचर्स देखें') }} &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PROBLEM / BENEFIT -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16" aria-labelledby="why-title">
      <div class="max-w-2xl">
        <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">{{ lang.t('Why Book Your Order', 'बुक योर ऑर्डर क्यों चुनें') }}</span>
        <h2 id="why-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {{ lang.t('Replace manual order slips and menu reprints with one organized workflow.', 'पर्ची और बार-बार मेनू छपवाने की झंझट खत्म करें।') }}
        </h2>
        <p class="mt-3 text-muted">
          {{ lang.t(
            'Designed for busy Indian dining floors so staff spend less time running back and forth and every table stays synced from first order to final bill.',
            'ताकि स्टाफ का समय बचे और पहला ऑर्डर देने से लेकर अंतिम बिल तक सब कुछ व्यवस्थित रहे।'
          ) }}
        </p>
      </div>

      <div class="mt-8 grid gap-5 md:grid-cols-2">
        <div class="rounded-3xl border border-line bg-white p-6">
          <p class="inline-flex items-center gap-2 rounded-full bg-chili-500/10 px-3 py-1 text-xs font-extrabold text-chili-600">
            <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
            {{ lang.t('Common Daily Bottlenecks', 'रोज़ाना की आम समस्याएं') }}
          </p>
          <ul class="mt-4 space-y-3 text-sm text-muted">
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-xmark mt-1 text-chili-500" aria-hidden="true"></i><span>Verbal or handwritten orders missed or misheard during rush hours</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-xmark mt-1 text-chili-500" aria-hidden="true"></i><span>Customers waiting just to ask for the menu, add roti/drinks, or request the bill</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-xmark mt-1 text-chili-500" aria-hidden="true"></i><span>Reprinting paper menus whenever prices change or an item runs out</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-xmark mt-1 text-chili-500" aria-hidden="true"></i><span>Confusion when multiple friends at one table want separate bills</span></li>
          </ul>
        </div>

        <div class="rounded-3xl border-2 border-forest-900 bg-white p-6">
          <p class="inline-flex items-center gap-2 rounded-full bg-leaf/15 px-3 py-1 text-xs font-extrabold text-leaf">
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
            {{ lang.t('With Book Your Order', 'बुक योर ऑर्डर के साथ समाधान') }}
          </p>
          <ul class="mt-4 space-y-3 text-sm font-medium text-ink">
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-check mt-1 text-leaf" aria-hidden="true"></i><span>Guests scan table QR, pick Half/Full portions, add cooking notes, and send straight to counter</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-check mt-1 text-leaf" aria-hidden="true"></i><span>Add more items anytime during the meal — all rounds merge into one running table session</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-check mt-1 text-leaf" aria-hidden="true"></i><span>Toggle dish availability or update prices in seconds from the Owner panel</span></li>
            <li class="flex items-start gap-2.5"><i class="fa-solid fa-check mt-1 text-leaf" aria-hidden="true"></i><span>Built-in per-guest bill split (My bill vs Whole table) + instant PDF invoice</span></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 3. BUILT FOR EVERY DINING FORMAT (SEO & MARKETING SEGMENTATION) -->
    <section class="bg-white py-14 lg:py-16" aria-labelledby="formats-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">{{ lang.t('Who It Is Built For', 'किसके लिए बनाया गया') }}</span>
            <h2 id="formats-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              {{ lang.t('One platform tailored for every hospitality setup.', 'हर तरह के खाने-पीने के बिज़नेस के लिए उपयुक्त।') }}
            </h2>
          </div>
          <a routerLink="/demo" class="text-sm font-bold text-forest-800 hover:underline">{{ lang.t('Request a tailored demo', 'अपने बिज़नेस के लिए डेमो लें') }} &rarr;</a>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article class="rounded-3xl border border-line bg-paper p-5">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-marigold-400"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-display text-lg font-extrabold">Restaurants &amp; Family Dining</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-muted">Full Veg/Non-Veg digital menus, Half/Full portions, multi-round dining orders, and GST/service-charge PDF bills.</p>
          </article>
          <article class="rounded-3xl border border-line bg-paper p-5">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-marigold-400"><i class="fa-solid fa-mug-hot" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-display text-lg font-extrabold">Cafés &amp; Bakeries</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-muted">Fast QR self-ordering for groups at one table where each friend can split and track their own bill separately.</p>
          </article>
          <article class="rounded-3xl border border-line bg-paper p-5">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-marigold-400"><i class="fa-solid fa-fire-burner" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-display text-lg font-extrabold">Dhabas &amp; Highway Eateries</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-muted">Bilingual English &amp; हिंदी interface, loud sound + push alerts at the counter, and quick UPI or Cash settlement.</p>
          </article>
          <article class="rounded-3xl border border-line bg-paper p-5">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-marigold-400"><i class="fa-solid fa-hotel" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-display text-lg font-extrabold">Hotels &amp; Resorts</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-muted">Manage up to 200 tables, custom branding in Hotel Studio, role-based staff logins, and guest feedback tracking.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. CORE FEATURES -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16" aria-labelledby="features-title">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">{{ lang.t('Implemented Capabilities', 'मुख्य सुविधाएं') }}</span>
          <h2 id="features-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {{ lang.t('Everything your floor, kitchen, and owner need.', 'ग्राहक, किचन, काउंटर और मालिक के लिए पूरा सिस्टम।') }}
          </h2>
        </div>
        <a routerLink="/features" class="inline-flex h-10 items-center gap-2 rounded-full border border-forest-900 px-4 text-xs font-extrabold text-forest-900 transition hover:bg-forest-900 hover:text-white">
          {{ lang.t('View All Features', 'सभी फीचर्स देखें') }} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>

      <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <app-feature-card
          icon="fa-qrcode"
          badge="Customer QR"
          title="QR Table Ordering"
          description="Guests scan the unique table QR token with any phone camera and order straight from the browser or PWA."
          [points]="['No app download required', 'Optional GPS / geo-radius verification', 'Call waiter or request bill in 1 tap']"
        />
        <app-feature-card
          icon="fa-book-open"
          badge="Menu Builder"
          title="Digital Menu & Portions"
          description="Organize categories, Veg/Non-Veg tags, spice level, prep time, Half/Full or custom portions, and live availability."
          [points]="['Instant out-of-stock toggle', 'Upload your dish photos or use ready ones', 'Dish ratings from dining guests']"
        />
        <app-feature-card
          icon="fa-receipt"
          badge="Billing"
          title="Split Bills & PDF Invoices"
          description="Multiple phones on the same table can order together and choose My bill or Whole table at checkout."
          [points]="['Add extra items to active dining session', 'Record UPI, Cash, or Card at counter', 'Downloadable GST-ready PDF invoice']"
        />
        <app-feature-card
          icon="fa-kitchen-set"
          badge="Operations"
          title="Live Counter & Kitchen Screens"
          description="Orders arrive instantly over live SSE streams with audio chimes and web push notifications."
          [points]="['Customizable workflow stages in Studio', 'Seat-wise & guest-wise table drawer', 'Edit or void safeguards']"
        />
        <app-feature-card
          icon="fa-chart-line"
          badge="Owner Portal"
          title="Analytics & Role-Based Staff"
          description="Separate logins for Owner, Counter, and Kitchen staff, plus a live revenue dashboard with date filters."
          [points]="['Revenue & growth vs previous period', 'Today orders, bills & customer counts', 'Plan capacity tracking']"
        />
        <app-feature-card
          icon="fa-language"
          badge="Reach"
          title="Bilingual EN / हिंदी & Discovery"
          description="Switch between English and Hindi across customer and staff screens, plus optional listing in our restaurant directory."
          [points]="['Public hotel profile & menu preview', 'Built-in English / Hindi dining guide', 'Custom hotel colors & copy in Studio']"
        />
      </div>
    </section>

    <!-- 5. HOW IT WORKS -->
    <section id="how-it-works" class="scroll-mt-20 bg-forest-950 py-14 text-white lg:py-16" aria-labelledby="how-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <div class="max-w-2xl">
          <span class="text-xs font-extrabold uppercase tracking-wider text-marigold-400">{{ lang.t('Simple 5-Step Flow', 'आसान 5-स्टेप प्रक्रिया') }}</span>
          <h2 id="how-title" class="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            {{ lang.t('Go live from signup to your first table QR order in minutes.', 'रजिस्ट्रेशन से लेकर पहले QR ऑर्डर तक मिनटों में शुरू करें।') }}
          </h2>
        </div>

        <ol class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          @for (step of howSteps; track step.n) {
            <li class="rounded-3xl border border-white/10 bg-white/5 p-5">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-marigold-400 font-display text-sm font-extrabold text-forest-950">
                {{ step.n }}
              </span>
              <h3 class="mt-4 font-display text-lg font-bold">{{ step.title }}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-white/75">{{ step.desc }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <!-- 6. MARKETING ADDITION: INTERACTIVE PLAN & TABLE CAPACITY ESTIMATOR -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16" aria-labelledby="calc-title">
      <div class="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <div class="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span class="inline-flex items-center gap-2 rounded-full bg-forest-900/10 px-3 py-1 text-xs font-extrabold text-forest-900">
              <i class="fa-solid fa-calculator" aria-hidden="true"></i>
              {{ lang.t('Interactive Plan Finder', 'सही प्लान चुनें (कैलकुलेटर)') }}
            </span>
            <h2 id="calc-title" class="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {{ lang.t('See which plan fits your tables, menu, and staff.', 'अपने टेबल, डिश और स्टाफ के हिसाब से सही प्लान जानें।') }}
            </h2>
            <p class="mt-2 text-sm text-muted">
              {{ lang.t(
                'Adjust your restaurant size below to check recommended capacity against our live subscription limits.',
                'अपनी टेबल, मेनू आइटम और स्टाफ की संख्या चुनकर तुरंत उपयुक्त प्लान देखें।'
              ) }}
            </p>

            <div class="mt-6 space-y-5">
              <div>
                <div class="flex justify-between text-xs font-bold">
                  <label for="calc-tables">Dining Tables</label>
                  <span class="text-forest-900">{{ calcTables() }} tables</span>
                </div>
                <input
                  id="calc-tables"
                  type="range"
                  min="1"
                  max="120"
                  [value]="calcTables()"
                  (input)="onCalcChange('tables', +$any($event.target).value)"
                  class="mt-2 w-full accent-forest-900"
                />
              </div>

              <div>
                <div class="flex justify-between text-xs font-bold">
                  <label for="calc-dishes">Menu Items / Recipes</label>
                  <span class="text-forest-900">{{ calcDishes() }} items</span>
                </div>
                <input
                  id="calc-dishes"
                  type="range"
                  min="1"
                  max="500"
                  [value]="calcDishes()"
                  (input)="onCalcChange('dishes', +$any($event.target).value)"
                  class="mt-2 w-full accent-forest-900"
                />
              </div>

              <div>
                <div class="flex justify-between text-xs font-bold">
                  <label for="calc-staff">Counter &amp; Kitchen Staff Logins</label>
                  <span class="text-forest-900">{{ calcStaff() }} staff</span>
                </div>
                <input
                  id="calc-staff"
                  type="range"
                  min="1"
                  max="50"
                  [value]="calcStaff()"
                  (input)="onCalcChange('staff', +$any($event.target).value)"
                  class="mt-2 w-full accent-forest-900"
                />
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-forest-900 p-6 text-white">
            <p class="text-xs font-bold uppercase tracking-wider text-marigold-300">Recommended Plan</p>
            @if (recommendedPlan(); as rec) {
              <h3 class="mt-2 font-display text-2xl font-extrabold">{{ rec.plan_name }}</h3>
              <p class="mt-1 font-display text-4xl font-extrabold text-marigold-400">
                {{ rec.price | currency: (rec.currency_code || 'INR') : 'symbol-narrow' : '1.0-0' }}
                <span class="text-sm font-semibold text-white/75">
                  {{ rec.duration_days > 0 ? '/ ' + rec.duration_days + ' days' : '/ free' }}
                </span>
              </p>
              <p class="mt-2 text-xs text-white/75">{{ rec.description }}</p>

              <div class="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white/10 p-3 text-center text-xs">
                <div><p class="text-white/65">Tables</p><p class="font-extrabold">Up to {{ rec.max_tables }}</p></div>
                <div><p class="text-white/65">Menu</p><p class="font-extrabold">Up to {{ rec.max_dishes }}</p></div>
                <div><p class="text-white/65">Staff</p><p class="font-extrabold">Up to {{ rec.max_staff }}</p></div>
              </div>

              <div class="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  routerLink="/staff/register"
                  (click)="trackRegister('calculator')"
                  class="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-marigold-400 px-4 text-xs font-extrabold text-forest-950 hover:bg-marigold-300"
                >
                  Start Free First
                </a>
                <a
                  routerLink="/demo"
                  [queryParams]="{ tables: calcTables() }"
                  class="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-white/25 px-4 text-xs font-bold text-white hover:bg-white/10"
                >
                  Book Setup Demo
                </a>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- 7. PRICING PREVIEW -->
    <section class="bg-white py-14 lg:py-16" aria-labelledby="pricing-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">{{ lang.t('Transparent Pricing', 'पारदर्शी प्लान') }}</span>
            <h2 id="pricing-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              {{ lang.t('Start on the Free Starter plan and upgrade as you grow.', 'मुफ़्त प्लान से शुरू करें और जरूरत पड़ने पर अपग्रेड करें।') }}
            </h2>
          </div>
          <a routerLink="/pricing" class="text-sm font-bold text-forest-800 hover:underline">{{ lang.t('Compare all plans', 'सभी प्लान की तुलना करें') }} &rarr;</a>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (p of leads.plans(); track p.pk_plan_id) {
            <app-pricing-card
              [plan]="p"
              [highlighted]="p.plan_code === 'quarterly_3m'"
              [badge]="p.plan_code === 'quarterly_3m' ? 'Popular' : (p.plan_code === 'annual' ? 'Best Value' : '')"
            />
          }
        </div>
      </div>
    </section>

    <!-- 8. LIVE PARTNER RESTAURANTS PREVIEW -->
    @if (partners().length) {
      <section class="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16" aria-labelledby="partners-title">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">{{ lang.t('Live Directory', 'पार्टनर रेस्तरां') }}</span>
            <h2 id="partners-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              {{ lang.t('Explore partner restaurants on Book Your Order.', 'Book Your Order पर लाइव रेस्तरां देखें।') }}
            </h2>
          </div>
          <a routerLink="/restaurants" class="text-sm font-bold text-forest-800 hover:underline">{{ lang.t('Browse full directory', 'सभी रेस्तरां देखें') }} &rarr;</a>
        </div>

        <div class="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (h of partners(); track h.hotel_slug) {
            <article class="flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-md">
              <div class="relative h-36 bg-forest-900/10">
                @if (h.cover_image) {
                  <img [src]="api.fileUrl(h.cover_image)" alt="{{ h.hotel_name }}" loading="lazy" class="h-full w-full object-cover" />
                } @else {
                  <div class="grid h-full place-items-center bg-gradient-to-br from-forest-900 to-forest-700">
                    <img [src]="api.fileUrl(h.logo) || 'images/logo.svg'" alt="" class="h-14 w-14 rounded-2xl object-contain" />
                  </div>
                }
                <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-ink shadow">
                  <i class="fa-solid fa-star text-marigold-500" aria-hidden="true"></i> {{ h.google_rating }}
                </span>
              </div>
              <div class="flex flex-1 flex-col p-5">
                <h3 class="font-display text-lg font-extrabold">{{ h.hotel_name }}</h3>
                @if (h.city) { <p class="text-xs font-semibold text-forest-700">{{ h.city }}</p> }
                @if (h.tagline) { <p class="mt-1.5 line-clamp-2 text-xs text-muted">{{ h.tagline }}</p> }
                <div class="mt-auto flex items-center justify-between pt-4">
                  <span class="text-xs text-muted">{{ h.dish_count }} dishes</span>
                  <div class="flex gap-2">
                    <a [routerLink]="['/hotel', h.hotel_slug]" class="inline-flex h-8 items-center rounded-xl border border-line px-3 text-xs font-bold hover:bg-paper">Details</a>
                    <a [routerLink]="['/h', h.hotel_slug]" class="inline-flex h-8 items-center rounded-xl bg-marigold-400 px-3 text-xs font-extrabold text-forest-950 hover:bg-marigold-300">Open Menu</a>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </section>
    }

    <!-- 9. MARKETING REACH: SHARE & REFERRAL KIT -->
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <app-share-kit />
    </section>

    <!-- 10. FAQ ACCORDION -->
    <section class="mx-auto max-w-4xl px-4 py-14 sm:px-8 lg:py-16" aria-labelledby="faq-title">
      <div class="text-center">
        <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">FAQ</span>
        <h2 id="faq-title" class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {{ lang.t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल') }}
        </h2>
      </div>

      <div class="mt-8 space-y-3">
        @for (item of faqs; track item.q; let i = $index) {
          <div class="overflow-hidden rounded-2xl border border-line bg-white">
            <h3>
              <button
                type="button"
                (click)="toggleFaq(i)"
                [attr.aria-expanded]="openFaq() === i"
                [attr.aria-controls]="'faq-panel-' + i"
                class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-ink transition hover:bg-paper"
              >
                <span>{{ item.q }}</span>
                <i class="fa-solid shrink-0 text-xs text-forest-800" [class]="openFaq() === i ? 'fa-minus' : 'fa-plus'" aria-hidden="true"></i>
              </button>
            </h3>
            @if (openFaq() === i) {
              <div [id]="'faq-panel-' + i" class="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                {{ item.a }}
              </div>
            }
          </div>
        }
      </div>
    </section>

    <!-- 11. FINAL CTA -->
    <section class="mx-auto max-w-7xl px-4 pb-16 sm:px-8">
      <div class="relative isolate overflow-hidden rounded-3xl bg-forest-900 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <img src="images/banners/indian-food.webp" width="1600" height="992" alt="" loading="lazy" class="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover" />
        <div class="pointer-events-none absolute inset-0 -z-10 bg-forest-950/80" aria-hidden="true"></div>
        <h2 class="font-display text-3xl font-extrabold sm:text-4xl">
          {{ lang.t('Start managing your restaurant today.', 'आज ही अपने रेस्तरां को स्मार्ट बनाएं।') }}
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
          {{ lang.t(
            'Create your hotel account free in minutes or schedule a guided walkthrough with our team.',
            'मिनटों में अपना मुफ़्त होटल अकाउंट बनाएं या हमारी टीम से डेमो बुक करें।'
          ) }}
        </p>
        <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            routerLink="/staff/register"
            (click)="trackRegister('final_cta')"
            class="inline-flex h-12 items-center gap-2 rounded-2xl bg-marigold-400 px-7 font-display text-sm font-extrabold text-forest-950 hover:bg-marigold-300"
          >
            {{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }}
            <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </a>
          <a
            routerLink="/demo"
            class="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 font-display text-sm font-bold text-white hover:bg-white/20"
          >
            {{ lang.t('Book a Demo', 'डेमो बुक करें') }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class PublicLandingHomeComponent implements OnInit {
  readonly lang = inject(LanguageService);
  readonly leads = inject(PublicLeadsService);
  readonly api = inject(HttpService);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);

  readonly sampleMenuUrl = 'https://bookyourorder.devtoolshub.co.in/h/hotel-sunrise';
  readonly previewTab = signal<'guest' | 'kitchen' | 'owner'>('guest');
  readonly calcTables = signal(12);
  readonly calcDishes = signal(60);
  readonly calcStaff = signal(4);
  readonly openFaq = signal<number | null>(0);
  readonly partners = signal<PublicHotelPreview[]>([]);

  readonly howSteps = [
    { n: 1, title: 'Register restaurant', desc: 'Sign up free with your restaurant details, location pin, and owner login.' },
    { n: 2, title: 'Add menu items', desc: 'Create categories, set Half/Full portions, Veg/Non-Veg tags, and prices.' },
    { n: 3, title: 'Create table QR', desc: 'Generate and print unique QR code stands for every dining table.' },
    { n: 4, title: 'Guests scan & order', desc: 'Diners scan from their phone camera, order in browser, and add rounds anytime.' },
    { n: 5, title: 'Kitchen & bill', desc: 'Staff prepare orders live, accept UPI/Cash at counter, and issue PDF invoices.' },
  ];

  readonly faqs = [
    {
      q: 'Do my customers need to install an app to order?',
      a: 'No. Guests simply scan the table QR code with their phone camera and the interactive menu opens directly in their mobile browser. It also works as a lightweight PWA if they choose to install it.',
    },
    {
      q: 'How fast can we set up our restaurant and table QRs?',
      a: 'You can register on the Free Starter plan in a couple of minutes, add your menu categories and dishes, generate table QR codes, and print them right from the admin portal.',
    },
    {
      q: 'What devices and internet connection do we need?',
      a: 'Any smartphone, tablet, or desktop computer with a modern browser works for Counter, Kitchen, and Owner dashboards. Standard broadband or mobile 4G/5G keeps live order alerts flowing.',
    },
    {
      q: 'What is included in the Free Starter plan?',
      a: 'The Free Starter plan includes 1 non-owner staff account, 1 dining table QR, and up to 3 menu items so you can test the complete customer-to-kitchen workflow before upgrading.',
    },
    {
      q: 'Can multiple people at the same table order and split the bill?',
      a: 'Yes. Each guest on the table gets their own session while staying linked to the table. Everyone can add items anytime and choose between paying My bill or Whole table.',
    },
    {
      q: 'How do payments, support, and plan upgrades work?',
      a: 'Customers settle offline at your counter via UPI, Cash, or Card and can download a PDF invoice. Paid plans (Monthly, 3-Month, Annual) can be requested inside your dashboard and you can submit support tickets anytime.',
    },
  ];

  readonly recommendedPlan = computed(() => {
    const plans = this.leads.plans();
    const t = this.calcTables();
    const d = this.calcDishes();
    const s = this.calcStaff();
    return (
      plans.find((p) => p.max_tables >= t && p.max_dishes >= d && p.max_staff >= s) ||
      plans[plans.length - 1] ||
      null
    );
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Book Your Order | QR Ordering & Restaurant Management Software',
      description: 'Manage digital menus, QR table orders, split bills, live kitchen boards, and restaurant operations with Book Your Order. Start free.',
      path: '/',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Book Your Order',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android, iOS',
          url: 'https://bookyourorder.devtoolshub.co.in/',
          description: 'QR table ordering, digital menus, split billing, and live counter & kitchen management software for restaurants, cafés, dhabas, and hotels.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: this.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    });
    this.analytics.track('landing_view');
    void this.leads.loadPlans();
    void this.loadPartners();
  }

  async loadPartners(): Promise<void> {
    try {
      const rows = await this.api.get<PublicHotelPreview[]>(API_CONSTANT.publicHotels, { sort: 'rating' });
      if (Array.isArray(rows)) this.partners.set(rows.slice(0, 3));
    } catch { /* optional preview */ }
  }

  onCalcChange(field: 'tables' | 'dishes' | 'staff', val: number): void {
    if (field === 'tables') this.calcTables.set(val);
    else if (field === 'dishes') this.calcDishes.set(val);
    else this.calcStaff.set(val);
    this.analytics.track('roi_calculate', { tables: this.calcTables(), dishes: this.calcDishes(), staff: this.calcStaff() });
  }

  toggleFaq(idx: number): void {
    this.openFaq.set(this.openFaq() === idx ? null : idx);
  }

  trackRegister(location: string): void {
    this.analytics.track('register_click', { location });
  }
}
