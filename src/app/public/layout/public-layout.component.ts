import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { PublicHeaderComponent } from '../components/header/public-header.component';
import { PublicFooterComponent } from '../components/footer/public-footer.component';
import { LanguageService } from '../../features/shared/services/language.service';
import { AnalyticsService } from '../../features/shared/services/analytics.service';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, PublicHeaderComponent, PublicFooterComponent],
  template: `
    <div class="flex min-h-screen flex-col bg-paper text-ink">
      <app-public-header />
      <main id="main-content" class="flex-1">
        <router-outlet />
      </main>
      <app-public-footer />

      @if (showMobileBar()) {
        <div class="sticky bottom-0 z-30 border-t border-line bg-white/95 px-4 py-2.5 backdrop-blur sm:hidden">
          <div class="grid grid-cols-2 gap-2.5">
            <a
              routerLink="/demo"
              class="inline-flex h-11 items-center justify-center rounded-xl border border-forest-900/20 bg-paper text-xs font-extrabold text-forest-900"
            >
              {{ lang.t('Book a Demo', 'डेमो बुक करें') }}
            </a>
            <a
              routerLink="/staff/register"
              (click)="analytics.track('register_click', { location: 'mobile_sticky' })"
              class="inline-flex h-11 items-center justify-center rounded-xl bg-marigold-400 text-xs font-extrabold text-forest-950"
            >
              {{ lang.t('Get Started Free', 'मुफ़्त शुरू करें') }}
            </a>
          </div>
        </div>
      }
    </div>
  `,
})
export class PublicLayoutComponent {
  readonly lang = inject(LanguageService);
  readonly analytics = inject(AnalyticsService);
  private readonly router = inject(Router);

  readonly showMobileBar = computed(() => {
    const url = this.router.url;
    return !url.startsWith('/demo') && !url.startsWith('/contact');
  });
}
