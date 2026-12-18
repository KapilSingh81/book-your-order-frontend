import { Component, computed, effect, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GuestService } from '../../services/guest.service';
import { MenuService } from '../../services/menu.service';
import { CartService } from '../../services/cart.service';
import { OrderService, guestLabel } from '../../services/order.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { LanguageService } from '../../../shared/services/language.service';
import { downloadInvoicePdf } from '../../../shared/utils/invoice-pdf';

@Component({
  selector: 'app-bill',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './bill.html',
})
export class Bill {
  readonly orders = inject(OrderService);
  readonly cart = inject(CartService);
  readonly me = inject(GuestService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly notify = inject(NotificationService);

  readonly base = this.menu.base;
  readonly hotel = this.menu.hotel;
  readonly content = this.menu.content;
  readonly label = guestLabel;
  readonly scope = signal<'mine' | 'table'>('mine');
  readonly methods = this.menu.methods;
  readonly method = signal('');
  readonly paying = signal(false);
  readonly error = signal('');
  readonly selfPay = this.menu.customerPay;

  // Dish rating state after payment
  readonly dishRatings = signal<Record<string, number>>({});
  readonly savingRatings = signal(false);
  readonly ratingsDone = signal(false);

  private readonly open = computed(() => (this.scope() === 'mine' ? this.orders.myBill() : this.orders.tableBill()));
  readonly receipt = computed(() => {
    if (this.open().lines.length) return null;
    const list = this.scope() === 'mine' ? this.orders.myReceipts() : this.orders.receiptsOf(this.cart.table());
    return list.at(-1) ?? null;
  });
  readonly lines = computed(() => this.receipt()?.lines ?? this.open().lines);
  readonly totals = computed(() => this.receipt()?.totals ?? this.open().totals);
  readonly half = computed(() => this.totals().tax / 2);
  readonly payable = computed(() => Math.round(this.totals().total));
  readonly roundOff = computed(() => this.payable() - this.totals().total);
  readonly billNo = computed(() => this.receipt()?.billNo ?? 'Not issued yet');
  readonly date = computed(() => this.receipt()?.paidAt ?? Date.now());
  readonly methodLabel = computed(() => this.receipt()?.methodName ?? this.methods().find((m) => m.id === this.method())?.label ?? '');
  readonly guestName = computed(() => {
    const r = this.receipt();
    if (r) return r.guestId ? r.guestName : 'Whole table';
    return this.scope() === 'mine' ? guestLabel(this.me.guest()) : 'Whole table';
  });
  readonly otherUnpaid = computed(() => this.orders.tableGuests().filter((g) => g.id !== this.me.guest().id && g.total > 0));

  constructor() {
    effect(() => {
      if (!this.method() && this.methods().length) this.method.set(this.methods()[0].id);
    });
  }

  async pay(): Promise<void> {
    if (this.paying()) return;
    this.paying.set(true);
    this.error.set('');
    try {
      if (this.selfPay()) {
        await this.orders.payAsGuest(this.method(), this.scope());
        this.notify.success('Payment received. Thank you for dining with us.', 'Paid');
      } else {
        await this.orders.requestBill();
        this.notify.info('The counter is on the way to collect the payment.', 'Bill requested');
      }
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.paying.set(false);
    }
  }

  downloadPdf(): void {
    const h = this.hotel();
    const t = this.totals();
    downloadInvoicePdf({
      hotelName: h.name,
      hotelAddress: `${h.address}${h.city ? ', ' + h.city : ''}`,
      hotelPhone: h.phone,
      gstin: h.gstin,
      billNo: this.billNo(),
      table: this.cart.table(),
      dateStr: new Date(this.date()).toLocaleString(),
      guestName: this.guestName(),
      currency: h.currencySymbol || 'Rs.',
      lines: this.lines(),
      subtotal: t.subtotal,
      discount: t.discount,
      refunded: this.receipt()?.refunded,
      serviceCharge: t.serviceCharge,
      serviceChargeRate: h.serviceChargeRate,
      taxLabel: this.receipt()?.taxLabel || h.taxLabel,
      taxRate: h.taxRate,
      splitTax: h.splitTax,
      tax: t.tax,
      roundOff: this.roundOff(),
      total: this.payable(),
      paidBy: this.receipt() ? this.methodLabel() : undefined,
      footerNote: this.content().billFooterNote,
    });
  }

  print(): void {
    window.print();
  }

  setDishRating(dishId: string, stars: number): void {
    this.dishRatings.update((m) => ({ ...m, [dishId]: stars }));
  }

  async submitDishRatings(): Promise<void> {
    if (this.savingRatings()) return;
    const entries = Object.entries(this.dishRatings())
      .map(([id, rating]) => ({ dish_id: Number(id), rating }))
      .filter((x) => Number.isFinite(x.dish_id) && x.rating >= 1 && x.rating <= 5);
    if (!entries.length) {
      this.notify.info('Tap stars next to a dish to rate it.', 'Rate dishes');
      return;
    }
    this.savingRatings.set(true);
    try {
      await this.orders.rateDishes(entries);
      this.ratingsDone.set(true);
      this.notify.success('Thank you for rating your dishes!', 'Ratings saved');
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.savingRatings.set(false);
    }
  }
}
