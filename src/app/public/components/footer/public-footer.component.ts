import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlatformService } from '../../../features/shared/services/platform.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';

@Component({
  selector: 'app-public-footer',
  imports: [RouterLink],
  template: `
    <footer class="border-t border-forest-800 bg-forest-950 text-white/80">
      <div class="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <a routerLink="/" class="inline-flex items-center gap-2.5 text-white">
            <img src="images/logo.svg" alt="" class="h-9 w-9" width="36" height="36" />
            <span class="font-display text-xl font-extrabold">{{ platform.brandName() }}</span>
          </a>
          <p class="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {{ lang.t(
              'Digital menus, table QR ordering, split bills, and live counter & kitchen operations built for restaurants, cafés, dhabas, and hotels.',
              'रेस्तरां, कैफ़े, ढाबों और होटलों के लिए डिजिटल मेनू, टेबल QR ऑर्डरिंग, स्प्लिट बिल और लाइव किचन प्रबंधन।'
            ) }}
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              (click)="shareSite()"
              class="inline-flex h-9 items-center gap-2 rounded-full bg-white/10 px-4 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <i class="fa-solid fa-share-nodes text-marigold-400" aria-hidden="true"></i>
              {{ copied() ? lang.t('Link Copied!', 'लिंक कॉपी हो गया!') : lang.t('Share with Restaurant Owners', 'होटल मालिकों के साथ शेयर करें') }}
            </button>
          </div>
        </div>

        <div>
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wider text-white">
            {{ lang.t('Product', 'प्रोडक्ट') }}
          </h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><a routerLink="/features" class="transition hover:text-white">{{ lang.t('Features', 'विशेषताएं') }}</a></li>
            <li><a routerLink="/pricing" class="transition hover:text-white">{{ lang.t('Pricing & Plans', 'प्लान और कीमतें') }}</a></li>
            <li><a routerLink="/demo" class="transition hover:text-white">{{ lang.t('Book a Demo', 'डेमो बुक करें') }}</a></li>
            <li><a routerLink="/h/hotel-sunrise" class="transition hover:text-white">{{ lang.t('Live Sample Menu', 'लाइव सैंपल मेनू') }}</a></li>
            <li><a routerLink="/restaurants" class="transition hover:text-white">{{ lang.t('Partner Restaurants', 'पार्टनर रेस्तरां') }}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wider text-white">
            {{ lang.t('Built For', 'किसके लिए उपयुक्त') }}
          </h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><a routerLink="/features" fragment="formats" class="transition hover:text-white">{{ lang.t('Restaurants & Family Dining', 'रेस्तरां और फैमिली डाइनिंग') }}</a></li>
            <li><a routerLink="/features" fragment="formats" class="transition hover:text-white">{{ lang.t('Cafés & Quick Service', 'कैफ़े और QSR') }}</a></li>
            <li><a routerLink="/features" fragment="formats" class="transition hover:text-white">{{ lang.t('Dhabas & Highway Dining', 'ढाबे और हाईवे डाइनिंग') }}</a></li>
            <li><a routerLink="/features" fragment="formats" class="transition hover:text-white">{{ lang.t('Hotels & Resorts', 'होटल और रिसॉर्ट') }}</a></li>
            <li><a routerLink="/guide" class="transition hover:text-white">{{ lang.t('User Guide (EN / हिंदी)', 'यूज़र गाइड (EN / हिंदी)') }}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wider text-white">
            {{ lang.t('Account & Legal', 'अकाउंट और कानूनी') }}
          </h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><a routerLink="/staff/register" class="font-semibold text-marigold-400 transition hover:text-marigold-300">{{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }} &rarr;</a></li>
            <li><a routerLink="/staff/login" class="transition hover:text-white">{{ lang.t('Staff / Owner Login', 'स्टाफ / मालिक लॉगिन') }}</a></li>
            <li><a routerLink="/contact" class="transition hover:text-white">{{ lang.t('Contact & Sales Support', 'संपर्क और सहायता') }}</a></li>
            <li><a routerLink="/privacy" class="transition hover:text-white">{{ lang.t('Privacy Policy', 'गोपनीयता नीति') }}</a></li>
            <li><a routerLink="/terms" class="transition hover:text-white">{{ lang.t('Terms of Service', 'सेवा की शर्तें') }}</a></li>
            <li><a href="photo-credits.html" target="_blank" rel="noopener" class="transition hover:text-white">{{ lang.t('Photo Credits', 'फ़ोटो क्रेडिट') }}</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55 sm:px-8">
        <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>&copy; {{ year }} {{ platform.brandName() }}. {{ lang.t('All rights reserved.', 'सर्वाधिकार सुरक्षित।') }}</span>
          <span>{{ lang.t('QR Table Ordering & Restaurant Management Platform', 'QR टेबल ऑर्डरिंग और रेस्तरां प्रबंधन प्लेटफ़ॉर्म') }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class PublicFooterComponent {
  readonly platform = inject(PlatformService);
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly year = new Date().getFullYear();
  readonly copied = signal(false);

  async shareSite(): Promise<void> {
    const shareUrl = 'https://bookyourorder.devtoolshub.co.in/?utm_source=footer_share&utm_medium=referral';
    this.analytics.track('share_click', { channel: 'footer' });

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Book Your Order — Smart QR Ordering for Restaurants',
          text: 'Check out Book Your Order for QR table ordering, split bills & live kitchen tracking. Free starter plan available!',
          url: shareUrl,
        });
        return;
      } catch {
        /* fallback to clipboard */
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch { /* ignore */ }
  }
}
