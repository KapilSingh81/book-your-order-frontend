import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Order, OrderService, Status, guestLabel } from '../../../customer/services/order.service';
import { printKot } from '../../../shared/utils/kot-print';
import { MenuService } from '../../../customer/services/menu.service';

@Component({
  selector: 'app-order-ticket',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './order-ticket.html',
})
export class OrderTicket {
  readonly order = input.required<Order>();
  readonly mode = input<'counter' | 'kitchen'>('counter');

  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  readonly busy = signal(false);
  readonly error = signal('');

  readonly status = computed(() => this.orders.statusOf(this.order()));
  readonly currentStage = computed(() => this.orders.stageByKey(this.status()));
  readonly nextStage = computed(() => this.orders.nextStageOf(this.order()));
  readonly isInitial = computed(() => this.orders.isInitial(this.order()));
  readonly isTerminal = computed(() => this.orders.isTerminal(this.order()));
  readonly canVoid = computed(() => this.isInitial() || this.orders.isCustomerEditable(this.order()));

  readonly dark = computed(() => this.mode() === 'kitchen');
  readonly who = computed(() => guestLabel(this.order().guest));
  readonly total = computed(() => this.order().lines.reduce((s, l) => s + l.price * l.qty, 0));

  readonly waited = computed(() => {
    const o = this.order();
    const since = this.isInitial() ? o.createdAt : o.statusAt;
    return Math.max(0, Math.floor((this.orders.clock() - since) / 60000));
  });
  readonly late = computed(() => {
    const m = this.waited();
    return this.isInitial() ? (m >= 3 ? 2 : m >= 1 ? 1 : 0) : m >= 15 ? 2 : m >= 8 ? 1 : 0;
  });

  printSlip(): void { printKot(this.order(), this.menu.hotel().name, this.who()); }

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
