import { Component, ElementRef, HostListener, computed, effect, inject, signal, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { GuestService } from '../../services/guest.service';
import { MenuService } from '../../services/menu.service';
import { OrderService } from '../../services/order.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-drawer.html',
})
export class CartDrawer {
  readonly cart = inject(CartService);
  readonly orders = inject(OrderService);
  readonly me = inject(GuestService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);

  readonly base = this.menu.base;
  readonly image = (d: Parameters<MenuService['imageOf']>[0]) => this.menu.imageOf(d);
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  readonly seats = computed(() => Array.from({ length: this.menu.seatsOf(this.cart.table()) }, (_, i) => i + 1));
  readonly tableList = computed(() => this.menu.tables());
  readonly existing = computed(() => this.orders.myBill().lines.reduce((n, l) => n + l.qty, 0));
  readonly others = computed(() => this.orders.tableGuests().filter((g) => g.id !== this.me.guest().id));
  readonly round = computed(() => this.orders.myOrders().length + 1);

  /** Breads and sides that go with what is in the cart, shown only when the cart has no bread yet. */
  readonly suggestions = computed(() => {
    const lines = this.cart.detailed();
    if (!lines.length) return [];
    const bread = this.menu.categories().find((c) => c.id === 'breads');
    if (!bread || lines.some((l) => l.dish.category === 'breads')) return [];
    return this.menu.dishes().filter((d) => d.category === bread.id && d.available).slice(0, 3);
  });

  constructor() {
    effect(() => {
      const open = this.cart.drawerOpen();
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) setTimeout(() => this.closeBtn()?.nativeElement.focus(), 60);
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.cart.close(); }

  firstPortion(d: { portions: { id: string; price: number }[] }): string {
    return d.portions.reduce((a, b) => (b.price < a.price ? b : a)).id;
  }

  readonly placing = signal(false);
  readonly error = signal('');

  async placeOrder(): Promise<void> {
    if (!this.cart.table() || this.placing()) return;
    this.placing.set(true);
    this.error.set('');
    try {
      const order = await this.orders.place();
      this.cart.clear();
      this.cart.close();
      if (order) this.notify.success(`${order.id} is with the kitchen for Table ${order.table}.`, 'Order placed');
      else this.notify.warning('No connection right now. Your order is saved and will be sent automatically.', 'Not sent yet');
      this.router.navigate([this.base(), 'orders']);
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.placing.set(false);
    }
  }
}
