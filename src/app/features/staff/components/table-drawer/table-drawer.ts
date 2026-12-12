import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MenuService } from '../../../customer/services/menu.service';
import { OrderService, STAGES, guestLabel } from '../../../customer/services/order.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

@Component({
  selector: 'app-table-drawer',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './table-drawer.html',
})
export class TableDrawer {
  /** Table number to show, or null when closed. */
  readonly table = input<number | null>(null);
  readonly closed = output<void>();

  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);

  readonly methods = this.menu.methods;
  readonly method = signal('');
  readonly busy = signal(false);
  /** null = whole table, otherwise one guest's share. */
  readonly who = signal<string | null>(null);

  readonly open = computed(() => this.table() !== null);
  readonly list = computed(() => (this.table() ? this.orders.ordersOf(this.table()!) : []));
  readonly guests = computed(() => (this.table() ? this.orders.guestsOf(this.table()!) : []));
  readonly bill = computed(() => (this.table() ? this.orders.billFor(this.table()!, this.who()) : { lines: [], totals: { subtotal: 0, tax: 0, total: 0 }, orderIds: [] }));
  /** One separate bill per customer, each with its own lines, GST and total. */
  readonly guestBills = computed(() => {
    const t = this.table();
    if (!t) return [];
    return this.guests()
      .map((g) => ({ guest: g, bill: this.orders.billFor(t, g.id) }))
      .filter((x) => x.bill.lines.length > 0);
  });
  readonly receipts = computed(() => (this.table() ? this.orders.receiptsOf(this.table()!) : []));
  readonly payable = computed(() => Math.round(this.bill().totals.total));
  readonly unpaidGuests = computed(() => this.guests().filter((g) => g.total > 0));
  readonly pending = computed(() => this.list().filter((o) => !o.paidBill && this.orders.statusOf(o) !== 'served').length);
  readonly info = computed(() => this.orders.tables().find((t) => t.number === this.table()));
  readonly name = guestLabel;
  readonly label = (s: string) => STAGES.find((x) => x.key === s)?.label ?? '';

  constructor() {
    effect(() => { document.body.style.overflow = this.open() ? 'hidden' : ''; });
    effect(() => { if (!this.method() && this.methods().length) this.method.set(this.methods()[0].id); });
    // Reset the selection when another table opens, or when the chosen guest has nothing left to pay.
    effect(() => {
      this.table();
      this.who.set(null);
    });
    effect(() => {
      const w = this.who();
      if (w && !this.guests().some((g) => g.id === w && g.total > 0)) this.who.set(null);
    });
  }

  /** Pay one customer's own bill, or pass null to pay everyone on the table in one go. */
  async pay(guestId: string | null): Promise<void> {
    const t = this.table();
    if (!t || this.busy()) return;
    this.busy.set(true);
    try {
      const g = this.guests().find((x) => x.id === guestId);
      const r = await this.orders.pay(this.method(), t, guestId);
      this.notify.success(`${g ? guestLabel(g) : 'Whole table'} paid by ${r.methodName || r.method}. Bill ${r.billNo}.`, 'Payment recorded');
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }

  async clear(): Promise<void> {
    const t = this.table();
    if (!t || this.busy()) return;
    this.busy.set(true);
    try {
      try {
        await this.orders.closeTable(t);
      } catch (e) {
        // Kuch unpaid ho to poochho, haan bole to zabardasti band karo
        if (!window.confirm(`${(e as Error).message}. Close Table ${t} anyway?`)) return;
        await this.orders.closeTable(t, true);
      }
      this.notify.info(`Table ${t} is free again.`, 'Table cleared');
      this.closed.emit();
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
}
