import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Dish } from '../../data/menu.data';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { DishMarquee } from '../dish-marquee/dish-marquee';

interface Slide {
  dish: Dish;
  id: string;
  line: string;
  from: string;
  to: string;
  glow: string;
}

const PALETTES = [
  { from: '#072622', to: '#145246', glow: '#f5a300' },
  { from: '#1f0a2e', to: '#5b1c55', glow: '#ffbf3c' },
  { from: '#2d0f0b', to: '#85301a', glow: '#ff8a3c' },
  { from: '#08243a', to: '#176a85', glow: '#7be0c3' },
  { from: '#2b1c05', to: '#7a4f0c', glow: '#ffd24a' },
];

@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink, CurrencyPipe, DishMarquee],
  templateUrl: './hero-slider.html',
})
export class HeroSlider {
  readonly cart = inject(CartService);
  readonly menu = inject(MenuService);
  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly content = this.menu.content;
  readonly image = (d: Dish) => this.menu.imageOf(d);
  readonly from = (d: Dish) => this.menu.priceFrom(d);

  /** Up to five available dishes, best sellers first, with first slide using hotel's dynamic theme colors. */
  readonly slides = computed<Slide[]>(() => {
    const ok = this.menu.dishes().filter((d) => d.available);
    const ranked = [...ok.filter((d) => d.bestseller), ...ok.filter((d) => !d.bestseller)].slice(0, 5);
    const th = this.hotel().theme;
    const dynamicFirst = { from: th.primaryDark, to: th.primary, glow: th.accentDark };
    const list = [dynamicFirst, ...PALETTES.slice(1)];
    return ranked.map((dish, i) => ({ dish, id: dish.id, line: dish.desc, ...list[i % list.length] }));
  });

  readonly active = signal(0);
  readonly paused = signal(false);
  readonly current = computed(() => this.slides()[this.active() % Math.max(1, this.slides().length)]);
  readonly dish = computed(() => this.current()?.dish);
  private touchX = 0;

  go(i: number): void {
    const n = this.slides().length || 1;
    this.active.set((i + n) % n);
  }
  next(): void { this.go(this.active() + 1); }
  prev(): void { this.go(this.active() - 1); }

  touchStart(e: TouchEvent): void { this.touchX = e.changedTouches[0].clientX; }
  touchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 45) dx < 0 ? this.next() : this.prev();
  }

  bg(s: Slide): string {
    return `radial-gradient(60% 70% at 72% 48%, ${s.glow}33 0%, transparent 70%), linear-gradient(135deg, ${s.from} 0%, ${s.to} 100%)`;
  }
}
