import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Order, OrderService, Status, guestLabel } from '../../../customer/services/order.service';

@Component({
  selector: 'app-order-ticket',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './order-ticket.html',
})
export class OrderTicket {
  readonly order = input.required<Order>();
  readonly mode = input<'counter' | 'kitchen'>('counter');

  readonly orders = inject(OrderService);
  readonly busy = signal(false);
  readonly error = signal('');

  readonly status = computed(() => this.orders.statusOf(this.order()));
  readonly dark = computed(() => this.mode() === 'kitchen');
  readonly who = computed(() => guestLabel(this.order().guest));
  readonly total = computed(() => this.order().lines.reduce((s, l) => s + l.price * l.qty, 0));

  /** Minutes the order has waited in its current step. */
  readonly waited = computed(() => {
    const o = this.order();
    const since = this.status() === 'placed' ? o.createdAt : o.statusAt;
    return Math.max(0, Math.floor((this.orders.clock() - since) / 60000));
  });
  readonly late = computed(() => {
    const m = this.waited();
    return this.status() === 'placed' ? (m >= 3 ? 2 : m >= 1 ? 1 : 0) : m >= 15 ? 2 : m >= 8 ? 1 : 0;
  });

  async remove(): Promise<void> {
    if (!confirm(`Remove ${this.order().id}? The guest will see it as cancelled and it will not be billed.`)) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.orders.voidOrder(this.order().pk, this.order().geo === 'outside' ? 'Cancelled: it was sent from outside the hotel.' : 'Cancelled by the hotel.');
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }

  async set(status: Status): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.orders.setStatus(this.order().pk, status);
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
}
