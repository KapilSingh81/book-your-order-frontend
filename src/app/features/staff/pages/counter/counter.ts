import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { OrderService, TableInfo } from '../../../customer/services/order.service';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { SoundService } from '../../services/sound.service';
import { StaffNotifyService } from '../../services/staff-notify.service';
import { OrderTicket } from '../../components/order-ticket/order-ticket';
import { NewOrder } from '../../components/new-order/new-order';
import { BillList } from '../../components/bill-list/bill-list';
import { TableDrawer } from '../../components/table-drawer/table-drawer';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-counter',
  imports: [CurrencyPipe, OrderTicket, TableDrawer, NewOrder, BillList],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './counter.html',
})
export class Counter {
  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly sound = inject(SoundService);
  private readonly notify = inject(NotificationService);
  private readonly attn = inject(StaffNotifyService);

  readonly tab = signal<'orders' | 'tables' | 'bills'>('orders');
  readonly selected = signal<number | null>(null);
  /** Naya order dialog: undefined = band, null = table abhi chunni hai */
  readonly orderFor = signal<number | null | undefined>(undefined);
  readonly tableCount = computed(() => this.orders.tables().length);

  readonly stateStyle: Record<TableInfo['state'], string> = {
    free: 'border-line bg-white text-muted',
    occupied: 'border-marigold-500/60 bg-marigold-300/25 text-ink',
    bill: 'border-chili-500 bg-chili-500/10 text-ink',
    paid: 'border-leaf/50 bg-leaf/10 text-ink',
  };
  readonly stateLabel: Record<TableInfo['state'], string> = {
    free: 'Free', occupied: 'Eating', bill: 'Wants the bill', paid: 'Paid',
  };

  private seenOrders: Set<string> | null = null;
  private seenAlerts: Set<string> | null = null;

  constructor() {
    // New order arrives -> chime + pop-up, e.g. "Table 5: new order, 2 Paneer Tikka, 4 Butter Naan".
    effect(() => {
      const list = this.orders.newOrders();
      untracked(() => {
        const ids = new Set(list.map((o) => o.id));
        if (this.seenOrders) {
          for (const o of list) {
            if (this.seenOrders.has(o.id)) continue;
            this.sound.chime('order');
            this.attn.attention(`New order - Table ${o.table}`);
            const items = o.lines.map((l) => `${l.qty} ${l.name} (${l.portion})`).join(', ');
            this.notify.info(`${items} · ${o.guest.name || (o.guest.seat ? 'Seat ' + o.guest.seat : 'Guest')}`, `Table ${o.table}: new order`);
          }
        }
        this.seenOrders = ids;
      });
    });
    effect(() => {
      const list = this.orders.pendingAlerts();
      untracked(() => {
        const ids = new Set(list.map((a) => a.id));
        if (this.seenAlerts) {
          for (const a of list) {
            if (this.seenAlerts.has(a.id)) continue;
            this.sound.chime('alert');
            this.attn.attention(`Table ${a.table} needs you`);
            this.notify.warning(a.type === 'bill' ? `${a.guestName || 'A guest'} wants to pay. Open the table to take payment.` : 'Needs a waiter at the table.', `Table ${a.table}`);
          }
        }
        this.seenAlerts = ids;
      });
    });
  }

  occupied(): number {
    return this.orders.tables().filter((t) => t.state !== 'free').length;
  }
  minutesAgo(at: number): number {
    return Math.max(0, Math.floor((this.orders.clock() - at) / 60000));
  }
}
