import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Dish } from '../../data/menu.data';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-dish-card',
  imports: [CurrencyPipe],
  templateUrl: './dish-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DishCard {
  readonly dish = input.required<Dish>();
  /** "auto" is a row on phones and a tile from 640px; "tile" is always a tile (used in the horizontal strip). */
  readonly layout = input<'auto' | 'tile' | 'row' | 'compact'>('auto');

  readonly cart = inject(CartService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly picked = signal<string | null>(null);

  readonly compact = computed(() => this.layout() === 'compact');
  readonly box = computed(() => ({ auto: 'flex-row sm:flex-col', tile: 'flex-col', row: 'flex-row', compact: 'flex-col' })[this.layout()]);
  readonly pic = computed(() => ({
    auto: 'order-2 m-3 h-[7.5rem] w-[7.5rem] rounded-2xl sm:order-none sm:m-0 sm:aspect-square sm:h-auto sm:w-full sm:rounded-none',
    tile: 'aspect-square w-full',
    row: 'order-2 m-3 h-28 w-28 rounded-2xl sm:h-36 sm:w-36',
    compact: 'aspect-square w-full',
  })[this.layout()]);
  readonly body = computed(() => ({ auto: 'p-4 pr-1 sm:pr-4', tile: 'p-4', row: 'p-4 pr-1', compact: 'p-3' })[this.layout()]);
  readonly image = computed(() => this.menu.imageOf(this.dish()));
  readonly tint = computed(() => this.menu.category(this.dish().category)?.tint ?? '#fff');
  /** The size the guest has selected (defaults to the cheapest). */
  readonly portion = computed(() => {
    const d = this.dish();
    return d.portions.find((p) => p.id === this.picked()) ?? d.portions.reduce((a, b) => (b.price < a.price ? b : a));
  });
  readonly multi = computed(() => this.dish().portions.length > 1);
  choose(id: string): void { this.picked.set(id); }
  readonly flames = computed(() => Array.from({ length: this.dish().spicy }));
  readonly qty = computed(() => this.cart.qty(this.dish().id, this.portion().id));
  readonly inCart = computed(() => this.cart.qty(this.dish().id));
}
