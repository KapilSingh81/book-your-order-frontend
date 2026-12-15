import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Dish } from '../../data/menu.data';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { DishMarquee } from '../dish-marquee/dish-marquee';
import { LanguageService } from '../../../shared/services/language.service';

interface Slide {
  dish: Dish;
  id: string;
  line: string;
  from: string;
  to: string;
  glow: string;
}

const mixHex = (hex: string, pct: number): string => {
  const n = parseInt((hex || '').replace('#', ''), 16);
  if (Number.isNaN(n)) return hex;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) + 255 * pct);
  const g = clamp(((n >> 8) & 255) + 255 * pct);
  const b = clamp((n & 255) + 255 * pct);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink, CurrencyPipe, DishMarquee],
  templateUrl: './hero-slider.html',
})
export class HeroSlider {
  readonly cart = inject(CartService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly content = this.menu.content;
  readonly image = (d: Dish) => this.menu.imageOf(d);
  readonly from = (d: Dish) => this.menu.priceFrom(d);

  /** Up to five available dishes, best sellers first, with every slide palette derived dynamically from hotel theme. */
  readonly slides = computed<Slide[]>(() => {
    const ok = this.menu.dishes().filter((d) => d.available);
    const ranked = [...ok.filter((d) => d.bestseller), ...ok.filter((d) => !d.bestseller)].slice(0, 5);
    const th = this.hotel().theme;
    const list = [
      { from: th.primaryDark, to: th.primary, glow: th.accentDark },
      { from: mixHex(th.primaryDark, -0.05), to: mixHex(th.primary, 0.12), glow: th.accent },
      { from: mixHex(th.danger, -0.35), to: mixHex(th.danger, -0.15), glow: th.accentDark },
      { from: mixHex(th.success, -0.35), to: mixHex(th.success, -0.1), glow: th.accent },
      { from: th.primaryDark, to: mixHex(th.accentDark, -0.25), glow: th.accent },
    ];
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
