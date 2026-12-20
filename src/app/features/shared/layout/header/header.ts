import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { MenuService } from '../../../customer/services/menu.service';
import { CartService } from '../../../customer/services/cart.service';
import { GuestService } from '../../../customer/services/guest.service';
import { ViewportService } from '../../services/viewport.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  readonly cart = inject(CartService);
  readonly me = inject(GuestService);
  readonly lang = inject(LanguageService);
  readonly menu = inject(MenuService);
  private readonly vp = inject(ViewportService);
  private readonly router = inject(Router);

  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly links = computed(() => [
    { label: this.lang.t('Menu'), path: `${this.base()}/menu`, icon: 'fa-utensils' },
    { label: this.lang.t('My orders'), path: `${this.base()}/orders`, icon: 'fa-bell-concierge' },
    { label: this.lang.t('Bill'), path: `${this.base()}/bill`, icon: 'fa-receipt' },
    { label: this.lang.t('Support & Feedback'), path: `${this.base()}/support`, icon: 'fa-headset' },
  ]);

  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);
  private readonly url = signal(this.router.url);

  readonly isHome = computed(() => /^\/h\/[^/?#]+\/?(\?.*)?(#.*)?$/.test(this.url()));
  readonly solid = computed(() => this.vp.phone() || this.scrolled() || !this.isHome() || this.mobileOpen());

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe((e) => {
      this.url.set((e as NavigationEnd).urlAfterRedirects);
      this.mobileOpen.set(false);
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }
}
