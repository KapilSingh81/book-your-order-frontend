import { Component, HostListener, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MenuService } from '../../../customer/services/menu.service';
import { OrderService, guestLabel } from '../../../customer/services/order.service';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

interface Line { key: string; dishId: string; portionId: string; name: string; portion: string; price: number; qty: number }

const MAX_QTY = 30;
const uid = (): string => globalThis.crypto?.randomUUID?.() ?? `s-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

/** Guest ke paas phone na ho (ya QR na chale): staff uski taraf se order le */
@Component({
  selector: 'app-new-order',
  imports: [CurrencyPipe],
  templateUrl: './new-order.html',
})
export class NewOrder {
  /** Table drawer se khula ho to table pehle se chuna hua */
  readonly startTable = input<number | null>(null);
  readonly closed = output<void>();

  readonly menu = inject(MenuService);
  readonly orders = inject(OrderService);
  readonly lang = inject(LanguageService);
  private readonly notify = inject(NotificationService);

  readonly table = linkedSignal<number | null>(() => this.startTable());
  readonly guestId = signal('');
  readonly guestName = signal('');
  readonly note = signal('');
  readonly category = signal('');
  readonly search = signal('');
  readonly lines = signal<Line[]>([]);
  readonly sending = signal(false);
  readonly error = signal('');
  readonly name = guestLabel;

  /** Wahi order dobara bheja (net kata) to server ek hi banata hai. Order badla to nayi id */
  private requestId = uid();

  readonly guests = computed(() => (this.table() ? this.orders.guestsOf(this.table()!) : []));
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((s, l) => s + l.qty * l.price, 0));
  readonly dishes = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.menu.dishes().filter((d) => (q ? d.name.toLowerCase().includes(q) : !this.category() || d.category === this.category()));
  });

  qtyOf(dishId: string, portionId: string): number { return this.lines().find((l) => l.key === `${dishId}|${portionId}`)?.qty ?? 0; }

  setTable(n: number | null): void {
    this.table.set(n);
    this.guestId.set('');
    this.touched();
  }
  touched(): void { this.requestId = uid(); this.error.set(''); }

  bump(dishId: string, portionId: string, by: number): void {
    const key = `${dishId}|${portionId}`;
    const dish = this.menu.dish(dishId);
    const portion = dish?.portions.find((p) => p.id === portionId);
    if (!dish || !portion) return;
    this.lines.update((ls) => {
      const list = ls.some((l) => l.key === key) ? ls : [...ls, { key, dishId, portionId, name: dish.name, portion: portion.label, price: portion.price, qty: 0 }];
      return list.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + by) } : l)).filter((l) => l.qty > 0);
    });
    this.touched();
  }

  @HostListener('document:keydown.escape')
  close(): void {
    if (this.sending()) return;
    if (this.lines().length && !window.confirm(this.lang.t('Close without sending this order?', 'यह ऑर्डर भेजे बिना बंद करें?'))) return;
    this.closed.emit();
  }

  async send(): Promise<void> {
    const table = this.table();
    if (!table) { this.error.set(this.lang.t('Choose a table first.', 'पहले टेबल चुनें।')); return; }
    if (this.sending() || !this.lines().length) return;
    this.sending.set(true);
    this.error.set('');
    try {
      const o = await this.orders.placeForGuest({
        table, request_id: this.requestId, note: this.note().trim(),
        guest_id: this.guestId() || undefined,
        guest_name: this.guestId() ? undefined : this.guestName().trim(),
        items: this.lines().map((l) => ({ dish_id: Number(l.dishId), portion_id: Number(l.portionId), qty: l.qty })),
      });
      this.notify.success(`${o.id} · Table ${table}`, this.lang.t('Order sent to the kitchen', 'ऑर्डर किचन को भेजा'));
      this.closed.emit();
    } catch (e) {
      this.error.set((e as Error).message);
      void this.menu.refresh();
    } finally {
      this.sending.set(false);
    }
  }
}
