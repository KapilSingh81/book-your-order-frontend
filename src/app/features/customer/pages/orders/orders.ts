import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { GuestService } from '../../services/guest.service';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { Order, OrderService, STAGES, guestLabel } from '../../services/order.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

@Component({
  selector: 'app-orders',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './orders.html',
})
export class Orders {
  readonly orders = inject(OrderService);
  readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);

  readonly me = inject(GuestService);
  private readonly menu = inject(MenuService);
  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly scope = signal<'mine' | 'table'>('mine');
  readonly label = guestLabel;
  readonly list = computed(() => (this.scope() === 'mine' ? this.orders.myOrders() : this.orders.tableOrders()));
  readonly stages = STAGES;
  readonly pillClass: Record<string, string> = {
    placed: 'bg-paper text-muted',
    preparing: 'bg-marigold-300/50 text-marigold-600',
    served: 'bg-forest-900 text-white',
  };

  waitedMin(o: Order): number { return Math.max(0, Math.floor((this.orders.clock() - o.createdAt) / 60000)); }
  /** Order bheja par hotel ki screen par abhi nahi dikha, kaafi der ho gayi */
  slow(o: Order): boolean { return o.status === 'placed' && !o.seen && this.waitedMin(o) >= 2; }

  idx(o: Order): number { return this.orders.stageIndex(o); }
  progress(o: Order): number { return (this.idx(o) / (STAGES.length - 1)) * 100; }
  qtyOf(o: Order): number { return o.lines.reduce((n, l) => n + l.qty, 0); }

  isMine(o: Order): boolean { return o.guest.id === this.me.guest().id; }

  /** One more of a single line, e.g. 6 more roti, without re-ordering everything. */
  more(o: Order, id: string, p: string): void {
    this.cart.add(id, p);
    this.cart.open();
  }

  again(o: Order): void {
    this.orders.reorder(o);
    this.cart.open();
  }

  async callWaiter(): Promise<void> {
    try {
      await this.orders.callWaiter();
      this.notify.info(`A waiter is on the way to Table ${this.cart.table()}.`, 'Waiter called');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  async requestBill(): Promise<void> {
    try {
      await this.orders.requestBill();
      this.notify.info('The counter knows you are ready to pay.', 'Bill requested');
    } catch (e) {
      this.notify.error((e as Error).message);
      return;
    }
    this.router.navigate([this.base(), 'bill']);
  }
}
