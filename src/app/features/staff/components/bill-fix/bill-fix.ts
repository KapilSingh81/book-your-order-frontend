import { Component, computed, inject, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { OrderService, Receipt } from '../../../customer/services/order.service';
import { MenuService } from '../../../customer/services/menu.service';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { StaffSession } from '../../services/staff-session';

type Mode = 'method' | 'refund' | 'cancel';

/** Paid bill theek karna: payment ka tareeka, refund, ya galat bill radd (aakhri do sirf owner) */
@Component({
  selector: 'app-bill-fix',
  imports: [CurrencyPipe],
  templateUrl: './bill-fix.html',
})
export class BillFix {
  readonly bill = input.required<Receipt>();
  readonly changed = output<void>();

  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  readonly isOwner = inject(StaffSession).isAdmin;
  private readonly notify = inject(NotificationService);

  readonly mode = signal<Mode | null>(null);
  readonly method = signal('');
  readonly amount = signal('');
  readonly reason = signal('');
  readonly busy = signal(false);
  readonly error = signal('');

  readonly left = computed(() => Math.round((this.bill().totals.total - this.bill().refunded) * 100) / 100);
  readonly otherMethods = computed(() => this.menu.methods().filter((m) => this.mode() !== 'method' || m.id !== this.bill().method));
  /** Table abhi usi group ke paas hai? Khali ho chuki ho to bill radd nahi hota, refund hi raasta hai */
  readonly tableOpen = computed(() => this.orders.sessionOf(this.bill().table) === this.bill().session);

  start(m: Mode): void {
    this.mode.set(this.mode() === m ? null : m);
    this.error.set('');
    this.reason.set('');
    this.amount.set(String(this.left()));
    this.method.set(m === 'refund' ? this.bill().method : (this.otherMethods()[0]?.id ?? ''));
  }

  async save(): Promise<void> {
    const mode = this.mode();
    if (!mode || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const pk = this.bill().pk;
      if (mode === 'method') await this.orders.changeBillMethod(pk, this.method());
      else if (mode === 'refund') await this.orders.refundBill(pk, Number(this.amount()), this.method(), this.reason());
      else await this.orders.cancelBill(pk, this.reason());
      this.mode.set(null);
      this.notify.success(`Bill ${this.bill().billNo}`, mode === 'method' ? 'Payment method corrected' : mode === 'refund' ? 'Refund recorded' : 'Bill cancelled, bill it again');
      this.changed.emit();
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
}
