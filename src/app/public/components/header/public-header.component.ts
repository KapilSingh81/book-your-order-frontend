import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PlatformService } from '../../../features/shared/services/platform.service';
import { LanguageService } from '../../../features/shared/services/language.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';

@Component({
  selector: 'app-public-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-marigold-400 focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold focus:text-forest-950"
    >
      {{ lang.t('Skip to content', 'मुख्य सामग्री पर जाएं') }}
    </a>

    <header class="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <a routerLink="/" class="flex shrink-0 items-center gap-2.5">
          <img src="images/logo.svg" alt="Book Your Order logo" class="h-9 w-9" width="36" height="36" />
          <span class="font-display text-lg font-extrabold tracking-tight text-forest-950">
            {{ platform.brandName() }}
          </span>
        </a>

        <nav aria-label="Primary navigation" class="hidden items-center gap-1 lg:flex">
          <a
            routerLink="/features"
            routerLinkActive="bg-paper text-forest-900"
            class="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-paper hover:text-forest-900"
          >
            {{ lang.t('Features', 'विशेषताएं') }}
          </a>
          <a
            routerLink="/"
            fragment="how-it-works"
            class="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-paper hover:text-forest-900"
          >
            {{ lang.t('How it works', 'यह कैसे काम करता है') }}
          </a>
          <a
            routerLink="/pricing"
            routerLinkActive="bg-paper text-forest-900"
            class="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-paper hover:text-forest-900"
          >
            {{ lang.t('Pricing', 'प्लान और कीमतें') }}
          </a>
          <a
            routerLink="/restaurants"
            routerLinkActive="bg-paper text-forest-900"
            class="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-paper hover:text-forest-900"
          >
            {{ lang.t('Restaurants', 'रेस्तरां') }}
          </a>
          <a
            routerLink="/contact"
            routerLinkActive="bg-paper text-forest-900"
            class="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-paper hover:text-forest-900"
          >
            {{ lang.t('Contact', 'संपर्क करें') }}
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="lang.toggle()"
            class="h-9 rounded-full border border-line bg-paper px-3 text-xs font-bold text-ink transition hover:bg-line"
            [attr.aria-label]="lang.lang() === 'en' ? 'Switch language to Hindi' : 'Switch language to English'"
          >
            {{ lang.lang() === 'en' ? 'हिंदी' : 'EN' }}
          </button>

          <a
            routerLink="/staff/login"
            class="hidden h-10 items-center rounded-full border border-line px-4 text-sm font-bold text-ink transition hover:bg-paper sm:inline-flex"
          >
            {{ lang.t('Login', 'लॉगिन') }}
          </a>

          <a
            routerLink="/staff/register"
            (click)="trackRegister()"
            class="hidden h-10 items-center gap-1.5 rounded-full bg-marigold-400 px-4 text-sm font-extrabold text-forest-950 transition hover:bg-marigold-300 sm:inline-flex"
          >
            {{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }}
            <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </a>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            class="grid h-10 w-10 place-items-center rounded-xl border border-line bg-paper text-ink lg:hidden"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-marketing-nav"
            aria-label="Toggle navigation menu"
          >
            <i class="fa-solid" [class]="mobileOpen() ? 'fa-xmark' : 'fa-bars'" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <nav
          id="mobile-marketing-nav"
          aria-label="Mobile navigation"
          class="border-t border-line bg-white px-4 py-4 lg:hidden"
        >
          <div class="flex flex-col gap-1">
            <a routerLink="/features" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Features', 'विशेषताएं') }}</a>
            <a routerLink="/" fragment="how-it-works" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('How it works', 'यह कैसे काम करता है') }}</a>
            <a routerLink="/pricing" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Pricing', 'प्लान और कीमतें') }}</a>
            <a routerLink="/demo" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Book a Demo', 'डेमो बुक करें') }}</a>
            <a routerLink="/restaurants" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Partner Restaurants', 'पार्टनर रेस्तरां') }}</a>
            <a routerLink="/guide" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Guide', 'गाइड') }} (EN / हिंदी)</a>
            <a routerLink="/contact" (click)="close()" class="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-paper">{{ lang.t('Contact', 'संपर्क करें') }}</a>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
            <a routerLink="/staff/login" (click)="close()" class="inline-flex h-11 items-center justify-center rounded-xl border border-line text-sm font-bold text-ink">
              {{ lang.t('Login', 'लॉगिन') }}
            </a>
            <a routerLink="/staff/register" (click)="trackRegister(); close()" class="inline-flex h-11 items-center justify-center rounded-xl bg-marigold-400 text-sm font-extrabold text-forest-950">
              {{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }}
            </a>
          </div>
        </nav>
      }
    </header>
  `,
})
export class PublicHeaderComponent {
  readonly platform = inject(PlatformService);
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly mobileOpen = signal(false);

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.mobileOpen.set(false);
  }

  close(): void {
    this.mobileOpen.set(false);
  }

  trackRegister(): void {
    this.analytics.track('register_click', { location: 'header' });
  }
}
