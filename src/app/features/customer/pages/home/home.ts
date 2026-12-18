import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { GuestService } from '../../services/guest.service';
import { HeroSlider } from '../../components/hero-slider/hero-slider';
import { DishCard } from '../../components/dish-card/dish-card';
import { Order, OrderService } from '../../services/order.service';
import { ViewportService } from '../../../shared/services/viewport.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { telLink } from '../../../shared/utils/tel-link';
import { LanguageService } from '../../../shared/services/language.service';
import { QrArt } from '../../components/qr-art/qr-art';

@Component({
  selector: 'app-home',
  imports: [RouterLink, HeroSlider, DishCard, QrArt],
  templateUrl: './home.html',
})
export class Home {
  readonly cart = inject(CartService);
  readonly me = inject(GuestService);
  readonly vp = inject(ViewportService);
  readonly orders = inject(OrderService);
  readonly lang = inject(LanguageService);
  readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);

  readonly hotel = this.menu.hotel;
  readonly tel = telLink;
  readonly content = this.menu.content;
  readonly base = this.menu.base;
  readonly running = computed(() => this.orders.myOrders().filter((o) => !this.orders.isTerminal(o)));

  stageLabel(o: Order): string {
    return this.orders.stageByKey(o.status).label;
  }

  stageClass(o: Order): string {
    const c = this.orders.stageByKey(o.status).color;
    const map: Record<string, string> = {
      neutral: 'bg-paper text-muted',
      amber: 'bg-marigold-300/50 text-marigold-600',
      sky: 'bg-sky-100 text-sky-700',
      forest: 'bg-forest-900 text-white',
      emerald: 'bg-leaf/15 text-leaf',
      rose: 'bg-chili-500/15 text-chili-600',
    };
    return map[c] || 'bg-paper text-muted';
  }

  async callWaiter(): Promise<void> {
    try {
      await this.orders.callWaiter();
      this.notify.info(`A waiter is on the way to Table ${this.cart.table()}.`, 'Waiter called');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  readonly cover = (c: Parameters<MenuService['coverOf']>[0]) => this.menu.coverOf(c);

  readonly categories = computed(() =>
    this.menu.categories()
      .map((c) => ({ ...c, count: this.menu.dishes().filter((d) => d.category === c.id).length }))
      .filter((c) => c.count > 0),
  );
  readonly popular = computed(() => {
    const ok = this.menu.dishes().filter((d) => d.available);
    const best = ok.filter((d) => d.bestseller);
    return (best.length ? best : ok).slice(0, 6);
  });
}
