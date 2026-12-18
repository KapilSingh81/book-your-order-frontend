import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { GuestService } from '../../services/guest.service';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { Order, OrderLine, OrderService, guestLabel } from '../../services/order.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { telLink } from '../../../shared/utils/tel-link';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-orders',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './orders.html',
})
export class Orders {
  readonly orders = inject(OrderService);
  readonly cart = inject(CartService);
  readonly me = inject(GuestService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);

  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly stages = this.orders.stages;
  readonly scope = signal<'mine' | 'table'>('mine');
  readonly label = guestLabel;
  readonly tel = telLink;
  readonly list = computed(() => (this.scope() === 'mine' ? this.orders.myOrders() : this.orders.tableOrders()));

  // Customer inline order editor state
  readonly editingPk = signal<number | null>(null);
  readonly editLines = signal<OrderLine[]>([]);
  readonly editNote = signal('');
  readonly savingEdit = signal(false);

  pillClass(o: Order): string {
    const color = this.orders.stageByKey(o.status).color;
    const map: Record<string, string> = {
      neutral: 'bg-paper text-muted',
      amber: 'bg-marigold-300/50 text-marigold-600',
      sky: 'bg-sky-100 text-sky-700',
      forest: 'bg-forest-900 text-white',
      emerald: 'bg-leaf text-white',
      rose: 'bg-chili-500/15 text-chili-600',
    };
    return map[color] || 'bg-paper text-muted';
  }

  waitedMin(o: Order): number { return Math.max(0, Math.floor((this.orders.clock() - o.createdAt) / 60000)); }
  slow(o: Order): boolean { return this.orders.isInitial(o) && !o.seen && this.waitedMin(o) >= 2; }

  idx(o: Order): number { return this.orders.stageIndex(o); }
  progress(o: Order): number {
    const n = this.stages().length;
    if (n <= 1) return 100;
    return (this.idx(o) / (n - 1)) * 100;
  }
  qtyOf(o: Order): number { return o.lines.reduce((n, l) => n + l.qty, 0); }
  isMine(o: Order): boolean { return o.guest.id === this.me.guest().id; }

  canEdit(o: Order): boolean {
    return this.isMine(o) && this.menu.settings().customerEdit && this.orders.isCustomerEditable(o);
  }
  canCancel(o: Order): boolean {
    return this.isMine(o) && this.menu.settings().customerCancel && this.orders.isCustomerEditable(o);
  }

  startEdit(o: Order): void {
    this.editingPk.set(o.pk);
    this.editLines.set(o.lines.map((l) => ({ ...l })));
    this.editNote.set(o.note || '');
  }
  cancelEdit(): void {
    this.editingPk.set(null);
  }
  bumpEditQty(idx: number, delta: number): void {
    this.editLines.update((lines) =>
      lines
        .map((l, i) => (i === idx ? { ...l, qty: Math.min(30, l.qty + delta) } : l))
        .filter((l) => l.qty > 0),
    );
  }

  async saveEdit(o: Order): Promise<void> {
    if (this.savingEdit()) return;
    const lines = this.editLines();
    if (!lines.length) {
      this.notify.warning('Keep at least one item or cancel the order instead.');
      return;
    }
    this.savingEdit.set(true);
    try {
      await this.orders.editGuestOrder(
        o.pk,
        lines.map((l) => ({ dish_id: Number(l.id), portion_id: Number(l.p), qty: l.qty })),
        this.editNote(),
      );
      this.editingPk.set(null);
      this.notify.success(`${o.id} updated.`, 'Order updated');
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.savingEdit.set(false);
    }
  }

  async cancelOrder(o: Order): Promise<void> {
    if (!window.confirm(`Cancel ${o.id}? It will be removed from your bill.`)) return;
    try {
      await this.orders.cancelGuestOrder(o.pk, 'Cancelled by guest');
      if (this.editingPk() === o.pk) this.editingPk.set(null);
      this.notify.info(`${o.id} has been cancelled.`, 'Cancelled');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  more(_o: Order, id: string, p: string): void {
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
