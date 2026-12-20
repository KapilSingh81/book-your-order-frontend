import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Dish } from '../../data/menu.data';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { DishMarquee } from '../dish-marquee/dish-marquee';
import { LanguageService } from '../../../shared/services/language.service';

interface Slide {
  /** null = a mood photo of the kitchen/food, not a dish on the menu */
  dish: Dish | null;
  id: string;
  image: string;
  title: string;
  line: string;
  from: string;
  to: string;
  glow: string;
}

/** Shown only when the hotel has fewer than MIN_SLIDES dishes with a real photo. General food photos, no dish name or price */
const MOOD_PHOTOS = [
  { image: 'images/banners/hero-thali.webp', title: 'Fresh from our kitchen', line: 'Cooked when you order, served hot at your table.' },
  { image: 'images/banners/indian-food.webp', title: 'Something for everyone', line: 'Starters, mains and desserts, all on the menu.' },
  { image: 'images/banners/kitchen-chef.webp', title: 'Made by our chefs', line: 'Every order goes straight to the kitchen.' },
];
const MAX_SLIDES = 5;
const MIN_SLIDES = 3;
const newestFirst = (a: Dish, b: Dish) => (Number(b.id) || 0) - (Number(a.id) || 0);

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
  readonly from = (d: Dish) => this.menu.priceFrom(d);

  /**
   * The hotel's own dishes that have a real photo (uploaded, illustration, or a built-in photo matching the name):
   * best sellers first, then the newest, so a dish just added shows up here. Topped up with general food photos
   * when there are too few. Every slide palette comes from the hotel theme.
   */
  readonly slides = computed<Slide[]>(() => {
    const withPhoto = this.menu.dishes()
      .filter((d) => d.available)
      .map((dish) => ({ dish, image: this.menu.photoOf(dish) }))
      .filter((x) => x.image)
      .sort((a, b) => Number(!!b.dish.bestseller) - Number(!!a.dish.bestseller) || newestFirst(a.dish, b.dish));
    const ranked = [
      ...withPhoto.slice(0, MAX_SLIDES).map(({ dish, image }) => ({ dish, id: dish.id, image, title: dish.name, line: dish.desc })),
      ...MOOD_PHOTOS.slice(0, Math.max(0, MIN_SLIDES - withPhoto.length))
        .map((m) => ({ dish: null, id: m.image, image: m.image, title: this.lang.t(m.title), line: this.lang.t(m.line) })),
    ];
    const th = this.hotel().theme;
    const list = [
      { from: th.primaryDark, to: th.primary, glow: th.accentDark },
      { from: mixHex(th.primaryDark, -0.05), to: mixHex(th.primary, 0.12), glow: th.accent },
      { from: mixHex(th.danger, -0.35), to: mixHex(th.danger, -0.15), glow: th.accentDark },
      { from: mixHex(th.success, -0.35), to: mixHex(th.success, -0.1), glow: th.accent },
      { from: th.primaryDark, to: mixHex(th.accentDark, -0.25), glow: th.accent },
    ];
    return ranked.map((slide, i) => ({ ...slide, ...list[i % list.length] }));
  });

  readonly active = signal(0);
  readonly paused = signal(false);
  readonly current = computed(() => this.slides()[this.active() % Math.max(1, this.slides().length)]);
  readonly dish = computed(() => this.current()?.dish);
  private touchX = 0;

  constructor() {
    // Pick up dishes the owner added while this page was open
    const onShow = () => { if (document.visibilityState === 'visible' && this.menu.loaded()) void this.menu.refresh(); };
    const timer = setInterval(onShow, 60_000);
    document.addEventListener('visibilitychange', onShow);
    inject(DestroyRef).onDestroy(() => { clearInterval(timer); document.removeEventListener('visibilitychange', onShow); });
  }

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
