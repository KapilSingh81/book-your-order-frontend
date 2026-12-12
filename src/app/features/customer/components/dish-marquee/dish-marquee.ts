import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-dish-marquee',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './dish-marquee.html',
})
export class DishMarquee {
  private readonly menu = inject(MenuService);
  readonly base = this.menu.base;
  readonly image = (d: Parameters<MenuService['imageOf']>[0]) => this.menu.imageOf(d);
  readonly from = (d: Parameters<MenuService['priceFrom']>[0]) => this.menu.priceFrom(d);
  readonly dishes = computed(() => this.menu.dishes().filter((d) => d.available).slice(0, 18));
  readonly loop = [0, 1];
}
