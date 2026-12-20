import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common';
import { MenuService } from '../../../customer/services/menu.service';
import { Totals } from '../../../customer/services/cart.service';
import { Discount, OrderService, guestLabel } from '../../../customer/services/order.service';
import { LanguageService } from '../../../shared/services/language.service';
import { BillFix } from '../bill-fix/bill-fix';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

@Component({
  selector: 'app-table-drawer',
  imports: [CurrencyPipe, DatePipe, NgTemplateOutlet, BillFix],
  templateUrl: './table-drawer.html',
})
export class TableDrawer {
  /** Table number to show, or null when closed. */
  readonly table = input<number | null>(null);
  readonly closed = output<void>();
  readonly addOrder = output<number>();

  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly notify = inject(NotificationService);

  readonly fixing = signal<number | null>(null);

  /** Ek waqt me ek bill par chhoot. who = guest id, '' = poori table, null = band */
  readonly offWho = signal<string | null>(null);
  readonly offType = signal<Discount['type']>('percent');
  readonly offValue = signal('');
  readonly offReason = signal('');
  readonly offError = signal('');
  readonly offQuote = signal<{ discount: Discount; totals: Totals } | null>(null);

  readonly methods = this.menu.methods;
  readonly method = signal('');
  readonly busy = signal(false);
  /** null = whole table, otherwise one guest's share. */
  readonly who = signal<string | null>(null);

  readonly open = computed(() => this.table() !== null);
  readonly list = computed(() => (this.table() ? this.orders.ordersOf(this.table()!) : []));
  readonly guests = computed(() => (this.table() ? this.orders.guestsOf(this.table()!) : []));
  readonly bill = computed(() => (this.table() ? this.orders.billFor(this.table()!, this.who()) : { lines: [], totals: { subtotal: 0, serviceCharge: 0, tax: 0, total: 0 }, orderIds: [] }));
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
  readonly pending = computed(() => this.list().filter((o) => !o.paidBill && !this.orders.isTerminal(o)).length);
  readonly info = computed(() => this.orders.tables().find((t) => t.number === this.table()));
  readonly name = guestLabel;
  readonly label = (s: string) => this.orders.stageByKey(s).label;

  constructor() {
    effect(() => { document.body.style.overflow = this.open() ? 'hidden' : ''; });
    effect(() => { if (!this.method() && this.methods().length) this.method.set(this.methods()[0].id); });
    // Reset the selection when another table opens, or when the chosen guest has nothing left to pay.
    effect(() => {
      this.table();
      this.who.set(null);
      this.fixing.set(null);
      this.closeOffer();
    });
    effect(() => {
      const w = this.who();
      if (w && !this.guests().some((g) => g.id === w && g.total > 0)) this.who.set(null);
    });
  }

  openOffer(who: string | null): void {
    const key = who ?? '';
    const same = this.offWho() === key;
    this.closeOffer();
    if (!same) this.offWho.set(key);
  }
  closeOffer(): void {
    this.offWho.set(null);
    this.offValue.set('');
    this.offReason.set('');
    this.clearQuote();
  }
  clearQuote(): void { this.offQuote.set(null); this.offError.set(''); }
  setOfferType(type: Discount['type']): void { this.offType.set(type); this.offValue.set(''); this.clearQuote(); }

  /** Lagi hui chhoot, agar bill tab se badla na ho (naya order aaya to dobara lagani padegi) */
  offer(who: string | null, subtotal: number): { discount: Discount; totals: Totals } | null {
    const q = this.offQuote();
    return q && this.offWho() === (who ?? '') && Math.abs(q.totals.subtotal - subtotal) < 0.01 ? q : null;
  }

  async applyOffer(who: string | null): Promise<void> {
    const t = this.table();
    if (!t || this.busy()) return;
    const type = this.offType();
    const discount: Discount = type === 'coupon'
      ? { type, code: this.offValue().trim() }
      : { type, value: Number(this.offValue()), reason: this.offReason().trim() };
    this.busy.set(true);
    this.clearQuote();
    try {
      const q = await this.orders.quote(t, who, discount);
      this.offQuote.set({ discount, totals: q.totals });
    } catch (e) {
      this.offError.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }

  /** Pay one customer's own bill, or pass null to pay everyone on the table in one go. */
  async pay(guestId: string | null, discount?: Discount): Promise<void> {
    const t = this.table();
    if (!t || this.busy()) return;
    this.busy.set(true);
    try {
      const g = this.guests().find((x) => x.id === guestId);
      const r = await this.orders.pay(this.method(), t, guestId, discount);
      this.closeOffer();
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
        const reason = window.prompt(`${(e as Error).message}.\n\nClosing Table ${t} anyway will cancel its unpaid orders. Reason (required):`, '');
        if (reason === null) return;
        if (!reason.trim()) { this.notify.error('Please enter a reason to close the table.'); return; }
        await this.orders.closeTable(t, true, reason.trim());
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
