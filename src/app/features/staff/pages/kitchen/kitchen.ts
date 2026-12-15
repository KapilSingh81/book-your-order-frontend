import { Component, computed, inject, signal } from '@angular/core';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { OrderService } from '../../../customer/services/order.service';
import { OrderTicket } from '../../components/order-ticket/order-ticket';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-kitchen',
  imports: [OrderTicket],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './kitchen.html',
})
export class Kitchen {
  readonly orders = inject(OrderService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly notify = inject(NotificationService);
  readonly showStock = signal(false);
  readonly unavailableCount = computed(() => this.menu.dishes().filter((d) => !d.available).length);

  /** Dish khatam ho gayi? Ek tap me "Currently unavailable" — guests ke menu me turant dikhega, order nahi hoga */
  async toggleStock(id: string, available: boolean): Promise<void> {
    try {
      await this.menu.setAvailable(id, available);
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  /** Total quantity of each dish still to cook, so the chef can batch. */
  readonly prep = computed(() => {
    const m = new Map<string, { name: string; qty: number; veg: boolean }>();
    for (const o of [...this.orders.newOrders(), ...this.orders.cooking()]) {
      for (const l of o.lines) {
        const k = `${l.id}|${l.p}`;
        const p = m.get(k);
        m.set(k, { name: `${l.name} · ${l.portion}`, veg: l.veg, qty: (p?.qty ?? 0) + l.qty });
      }
    }
    return [...m.values()].sort((a, b) => b.qty - a.qty);
  });
}
