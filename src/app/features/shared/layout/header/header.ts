import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { MenuService } from '../../../customer/services/menu.service';
import { CartService } from '../../../customer/services/cart.service';
import { ViewportService } from '../../services/viewport.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  readonly cart = inject(CartService);
  private readonly vp = inject(ViewportService);
  private readonly router = inject(Router);

  private readonly menu = inject(MenuService);
  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly links = computed(() => [
    { label: 'Menu', path: `${this.base()}/menu`, icon: 'fa-utensils' },
    { label: 'My orders', path: `${this.base()}/orders`, icon: 'fa-bell-concierge' },
    { label: 'Bill', path: `${this.base()}/bill`, icon: 'fa-receipt' },
  ]);

  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);
  private readonly url = signal(this.router.url);

  readonly isHome = computed(() => /^\/h\/[^/?#]+\/?(\?.*)?(#.*)?$/.test(this.url()));
  /** Transparent over the hero, white everywhere else. */
  readonly solid = computed(() => this.vp.phone() || this.scrolled() || !this.isHome() || this.mobileOpen());

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.url.set((e as NavigationEnd).urlAfterRedirects);
      this.mobileOpen.set(false);
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }
}
