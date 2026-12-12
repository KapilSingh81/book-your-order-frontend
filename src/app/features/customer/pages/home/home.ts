import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { HeroSlider } from '../../components/hero-slider/hero-slider';
import { DishCard } from '../../components/dish-card/dish-card';
import { OrderService } from '../../services/order.service';
import { ViewportService } from '../../../shared/services/viewport.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { QrArt } from '../../components/qr-art/qr-art';

@Component({
  selector: 'app-home',
  imports: [RouterLink, HeroSlider, DishCard, QrArt],
  templateUrl: './home.html',
})
export class Home {
  readonly cart = inject(CartService);
  readonly vp = inject(ViewportService);
  readonly orders = inject(OrderService);
  private readonly notify = inject(NotificationService);
  readonly hotel = inject(MenuService).hotel;
  readonly running = computed(() => this.orders.myOrders().filter((o) => o.status !== 'served'));

  async callWaiter(): Promise<void> {
    try {
      await this.orders.callWaiter();
      this.notify.info(`A waiter is on the way to Table ${this.cart.table()}.`, 'Waiter called');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }
  private readonly menu = inject(MenuService);
  readonly base = this.menu.base;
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

  readonly steps = [
    { icon: 'fa-qrcode', title: 'Scan the QR on your table', text: 'Open your phone camera and point it at the code. The menu for this hotel opens in the browser.' },
    { icon: 'fa-utensils', title: 'Pick your dishes', text: 'Browse by category, filter vegetarian dishes and add what you like with the prices in front of you.' },
    { icon: 'fa-bell-concierge', title: 'Send the order', text: 'The counter is notified straight away with your table number and the kitchen starts cooking.' },
    { icon: 'fa-receipt', title: 'Eat, then pay', text: 'Order more any time on the same bill. When you are done, pay by UPI, card or cash and get the bill.' },
  ];
}
