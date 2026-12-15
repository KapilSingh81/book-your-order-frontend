import { Component, ElementRef, HostListener, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { loadJson, saveJson } from '../../services/local-store';
import { DishCard } from '../../components/dish-card/dish-card';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-menu',
  imports: [DishCard],
  templateUrl: './menu.html',
})
export class Menu {
  readonly cart = inject(CartService);
  readonly lang = inject(LanguageService);
  private readonly menu = inject(MenuService);
  private readonly route = inject(ActivatedRoute);
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly q = signal('');
  readonly veg = signal(false);
  readonly active = signal('');
  readonly categories = computed(() => this.sections().map((s) => ({ id: s.id, name: s.name })));
  /** half = compact cards, two per row on phones. full = wide cards, one per row on phones. */
  readonly size = signal<'half' | 'full'>(loadJson<'half' | 'full'>('byo-menu-size', 'full'));
  readonly gridClass = computed(() =>
    this.size() === 'half'
      ? 'grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
      : 'grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  );

  setSize(v: 'half' | 'full'): void {
    this.size.set(v);
    saveJson('byo-menu-size', v);
  }

  readonly sections = computed(() => {
    const term = this.q().trim().toLowerCase();
    return this.menu.categories().map((c) => ({
      ...c,
      dishes: this.menu.dishes().filter(
        (d) =>
          d.category === c.id &&
          (!this.veg() || d.veg) &&
          (!term || d.name.toLowerCase().includes(term) || d.desc.toLowerCase().includes(term)),
      ),
    })).filter((s) => s.dishes.length > 0);
  });
  readonly total = computed(() => this.sections().reduce((n, s) => n + s.dishes.length, 0));
  readonly filtered = computed(() => this.q().trim() !== '' || this.veg());

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      const q = p.get('q');
      if (q !== null) this.q.set(q);
      const cat = p.get('cat');
      if (cat && this.menu.categories().some((c) => c.id === cat)) setTimeout(() => this.jump(cat, false), 120);
    });

    // keep the active chip visible in the horizontal strip
    effect(() => {
      const id = this.active();
      this.host.nativeElement.querySelector(`#chip-${id}`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
    afterNextRender(() => this.onScroll());
  }

  clear(): void {
    this.q.set('');
    this.veg.set(false);
  }

  jump(id: string, smooth = true): void {
    this.active.set(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    let current = this.sections()[0]?.id;
    for (const s of this.sections()) {
      const el = document.getElementById(`cat-${s.id}`);
      if (el && el.getBoundingClientRect().top <= 150) current = s.id;
    }
    if (current && current !== this.active()) this.active.set(current);
  }
}
