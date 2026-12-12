import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartService, calcTotals, Totals } from './cart.service';
import { GuestService } from './guest.service';
import { loadJson, saveJson } from './local-store';
import { MenuService } from './menu.service';
import { ApiError, HttpService } from '../../shared/services/http.services.ts/http.services';
import { Geo, LocationService } from './location.service';
import { API_CONSTANT, apiUrl } from '../../shared/CONSTANT/API_CONSTANT';

/** Sirf teen status: order aaya (placed) -> kitchen bana raha hai (preparing) -> table par pahunch gaya (served) */
export type Status = 'placed' | 'preparing' | 'served';

export interface OrderLine {
  id: string;
  p: string;
  name: string;
  portion: string;
  price: number;
  qty: number;
  veg: boolean;
}

export interface GuestRef {
  id: string;
  name: string;
  seat: number | null;
}

export interface Order {
  pk: number; // server id (status badalne ke liye)
  id: string; // dikhne wala number, BYO-1042
  table: number;
  session: number;
  round: number; // 1 for the guest's first order, 2 for the next, ...
  createdAt: number;
  lines: OrderLine[];
  note: string;
  guest: GuestRef;
  status: Status;
  statusAt: number;
  paidBill?: string; // bill number once paid
  viaQr?: boolean;
  /** Counter / kitchen ne ye order apni screen par dekh liya ("hotel ko mil gaya") */
  seen?: boolean;
  /** Customer ki location: na (check band) / ok / outside (hotel se door) / unknown (location nahi mili) */
  geo?: 'na' | 'ok' | 'outside' | 'unknown';
  geoDistance?: number | null;
  /** Counter ne order hata diya */
  voided?: boolean;
  voidReason?: string;
}

/** Phone se nikla par abhi tak server ne confirm nahi kiya order (internet gaya / server busy). Phone isse khud dobara bhejta hai */
export interface PendingOrder {
  rid: string; // request id: dobara bhejne par bhi server ek hi order banata hai
  slug: string;
  table: number;
  k: string;
  note: string;
  guest: GuestRef;
  items: { dish_id: number; portion_id: number; qty: number }[];
  lines: { name: string; portion: string; qty: number }[];
  at: number;
  tries: number;
}

export interface FailedOrder {
  rid: string;
  lines: { name: string; portion: string; qty: number }[];
  message: string;
}

export interface Receipt {
  billNo: string;
  table: number;
  session: number;
  guestId: string | null; // null = whole table
  guestName: string;
  orderIds: string[];
  paidAt: number;
  method: string;
  methodName?: string;
  lines: OrderLine[];
  totals: Totals;
}

export interface StaffAlert {
  id: string;
  type: 'waiter' | 'bill';
  table: number;
  guestName: string;
  at: number;
  done: boolean;
}

export interface Stage {
  key: Status;
  label: string;
  hint: string;
  icon: string;
}

export const STAGES: Stage[] = [
  { key: 'placed', label: 'Order sent', hint: 'The kitchen has your order', icon: 'fa-paper-plane' },
  { key: 'preparing', label: 'Preparing', hint: 'The kitchen is cooking your food', icon: 'fa-fire-burner' },
  { key: 'served', label: 'Served', hint: 'Enjoy your meal', icon: 'fa-utensils' },
];

export type TableState = 'free' | 'occupied' | 'bill' | 'paid';

export interface GuestSummary {
  id: string;
  name: string;
  seat: number | null;
  items: number;
  total: number; // unpaid amount incl. tax
  paid: boolean;
  orders: number;
}

export interface TableInfo {
  number: number;
  name: string;
  seats: number;
  state: TableState;
  orders: Order[];
  guests: GuestSummary[];
  items: number;
  total: number; // unpaid amount incl. tax
}

export const guestLabel = (g: { name: string; seat: number | null }): string =>
  g.name.trim() || (g.seat ? `Seat ${g.seat}` : 'Guest');

interface Snapshot {
  sessions: Record<string, number>;
  orders: Order[];
  receipts: Receipt[];
  alerts: StaffAlert[];
}

const MIN = 60_000;
/** Itni der tak server tak na pahunche to order phone se hata dete hain (customer shayad ja chuka hai) */
const MAX_QUEUE_MS = 30 * MIN;
const uid = (): string => (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ?? `r-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
const POLL_MS = 3500;

/**
 * Orders, bills aur alerts. Data server par hai; yahan uska live copy rehta hai jo har kuch second me
 * refresh hota hai (customer apne table ka, counter/kitchen poore hotel ka).
 */
@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly cart = inject(CartService);
  private readonly menu = inject(MenuService);
  private readonly me = inject(GuestService);
  private readonly api = inject(HttpService);
  private readonly loc = inject(LocationService);

  readonly clock = signal(Date.now());

  private readonly _orders = signal<Order[]>([]);
  private readonly _sessions = signal<Record<string, number>>({});
  private readonly _receipts = signal<Receipt[]>([]);
  private readonly _alerts = signal<StaffAlert[]>([]);

  /** Counter and kitchen: show tickets one after another by time, or grouped by table and customer. */
  readonly grouped = signal<boolean>(loadJson<boolean>('byo3-grouped', true));
  /** Server se aakhri refresh fail hua to message (internet gaya, QR galat, ...) */
  readonly syncError = signal('');
  readonly synced = signal(false);

  /** Bheje ja rahe / bhejne baaki orders (phone me save rehte hain, app band hone par bhi) */
  readonly outbox = signal<PendingOrder[]>(loadJson<PendingOrder[]>('byo3-outbox', []));
  readonly failed = signal<FailedOrder[]>([]);
  readonly flushing = signal(false);
  private readonly inFlight = new Set<string>();

  readonly alerts = this._alerts.asReadonly();
  readonly allOrders = this._orders.asReadonly();
  readonly receipts = this._receipts.asReadonly();

  private timer: ReturnType<typeof setInterval> | null = null;
  private mode: 'customer' | 'staff' | null = null;
  private ticks = 0;
  private busy = false;

  // ---------- live sync ----------
  startCustomer(): void { this.start('customer'); }
  startStaff(): void { this.start('staff'); }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.mode = null;
  }

  private start(mode: 'customer' | 'staff'): void {
    if (this.mode === mode && this.timer) return;
    this.stop();
    this.mode = mode;
    this.ticks = 0;
    void this.refresh();
    this.timer = setInterval(() => { if (!document.hidden) void this.refresh(); }, POLL_MS);
  }

  /** Abhi ek baar server se naya data lo (action ke turant baad bhi use hota hai) */
  async refresh(): Promise<void> {
    if (this.busy || !this.mode) return;
    this.busy = true;
    try {
      let snap: Snapshot | null = null;
      if (this.mode === 'customer' && this.outbox().length) void this.flush();
      if (this.mode === 'staff') {
        snap = await this.api.get<Snapshot>(API_CONSTANT.orderLive);
      } else if (this.cart.table() && this.menu.slug()) {
        snap = await this.api.get<Snapshot>(
          apiUrl(API_CONSTANT.publicTable, { slug: this.menu.slug(), number: this.cart.table() }),
          { k: this.cart.token() },
        );
        // Menu (khaaskar "Currently unavailable") bhi taaza rakho
        if (++this.ticks % 6 === 0) void this.menu.refresh();
      }
      if (snap) {
        this._orders.set(snap.orders);
        this._sessions.set(snap.sessions);
        this._receipts.set(snap.receipts);
        this._alerts.set(snap.alerts);
        this.synced.set(true);
      }
      this.syncError.set('');
    } catch (e) {
      this.syncError.set((e as Error).message);
    } finally {
      this.busy = false;
    }
  }

  // ---------- sessions ----------
  sessionOf(table: number): number { return this._sessions()[table] ?? 0; }

  /** Orders of the people sitting at this table now (since the table was last cleared). */
  ordersOf(table: number): Order[] {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.table === table && o.session === s && !o.voided).sort((a, b) => b.createdAt - a.createdAt);
  }

  /** Counter ne jo orders hata diye (customer ko "Cancelled by the hotel" dikhane ke liye) */
  voidedOf(table: number, guestId: string | null = null): Order[] {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.voided && o.table === table && o.session === s && (!guestId || o.guest.id === guestId)).sort((a, b) => b.createdAt - a.createdAt);
  }

  ordersOfGuest(table: number, guestId: string): Order[] {
    return this.ordersOf(table).filter((o) => o.guest.id === guestId);
  }

  /** Everyone who has ordered at this table, with their own unpaid total. */
  guestsOf(table: number): GuestSummary[] {
    const map = new Map<string, GuestSummary>();
    const orders = [...this.ordersOf(table)].reverse();
    for (const o of orders) {
      const prev = map.get(o.guest.id) ?? { id: o.guest.id, name: o.guest.name, seat: o.guest.seat, items: 0, total: 0, paid: true, orders: 0 };
      const next: GuestSummary = { ...prev, name: o.guest.name || prev.name, seat: o.guest.seat ?? prev.seat, orders: prev.orders + 1 };
      if (!o.paidBill) next.paid = false;
      map.set(o.guest.id, next);
    }
    return [...map.values()].map((g) => {
      const b = this.billFor(table, g.id);
      return { ...g, items: b.lines.reduce((n, l) => n + l.qty, 0), total: b.totals.total };
    });
  }

  /** Unpaid lines merged by dish and portion. Pass a guest id for one person's share. */
  billFor(table: number, guestId: string | null = null): { lines: OrderLine[]; totals: Totals; orderIds: string[] } {
    const merged = new Map<string, OrderLine>();
    const orderIds: string[] = [];
    for (const o of this.ordersOf(table)) {
      if (o.paidBill) continue;
      if (guestId && o.guest.id !== guestId) continue;
      orderIds.push(o.id);
      for (const l of o.lines) {
        const key = `${l.id}|${l.p}`;
        const prev = merged.get(key);
        merged.set(key, prev ? { ...prev, qty: prev.qty + l.qty } : { ...l });
      }
    }
    const lines = [...merged.values()];
    return { lines, totals: calcTotals(lines.reduce((s, l) => s + l.price * l.qty, 0), this.menu.hotel().taxRate), orderIds };
  }

  receiptsOf(table: number, guestId: string | null = null): Receipt[] {
    const s = this.sessionOf(table);
    return this._receipts().filter((r) => r.table === table && r.session === s && (!guestId || r.guestId === null || r.guestId === guestId));
  }

  // ---------- this phone ----------
  private get guestId(): string { return this.me.guest().id; }

  readonly tableOrders = computed(() => this.ordersOf(this.cart.table()));
  readonly myVoided = computed(() => this.voidedOf(this.cart.table(), this.guestId));
  readonly myOrders = computed(() => this.ordersOfGuest(this.cart.table(), this.guestId));
  readonly myBill = computed(() => this.billFor(this.cart.table(), this.guestId));
  readonly tableBill = computed(() => this.billFor(this.cart.table()));
  readonly tableGuests = computed(() => this.guestsOf(this.cart.table()));
  readonly myReceipts = computed(() => this.receiptsOf(this.cart.table(), this.guestId));
  readonly myItemCount = computed(() => this.myBill().lines.reduce((n, l) => n + l.qty, 0));
  /** Everything this guest ordered is paid (and they ordered something). */
  readonly myPaid = computed(() => this.myOrders().length > 0 && this.myBill().lines.length === 0);

  // ---------- staff views ----------
  readonly activeOrders = computed(() => this._orders().filter((o) => o.session === this.sessionOf(o.table) && !o.paidBill && !o.voided));
  private by(status: Status, key: 'createdAt' | 'statusAt') {
    return this.activeOrders().filter((o) => o.status === status).sort((a, b) => a[key] - b[key]);
  }
  /** Naye orders: kitchen ko abhi shuru karna hai */
  readonly newOrders = computed(() => this.by('placed', 'createdAt'));
  readonly cooking = computed(() => this.by('preparing', 'statusAt'));
  readonly served = computed(() => this.by('served', 'statusAt').reverse());
  readonly pendingAlerts = computed(() => this._alerts().filter((a) => !a.done).sort((a, b) => a.at - b.at));

  readonly tables = computed<TableInfo[]>(() =>
    this.menu.tables().map((t) => {
      const orders = this.ordersOf(t.number);
      const guests = this.guestsOf(t.number);
      const bill = this.billFor(t.number);
      const asked = this._alerts().some((a) => a.type === 'bill' && a.table === t.number && !a.done);
      const live = orders.length > 0;
      const state: TableState = !live ? 'free' : bill.lines.length === 0 ? 'paid' : asked ? 'bill' : 'occupied';
      return { number: t.number, name: t.name, seats: t.seats, state, orders, guests, items: bill.lines.reduce((s, l) => s + l.qty, 0), total: bill.totals.total };
    }),
  );

  readonly todaySales = computed(() => {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    return this._receipts().filter((r) => r.paidAt >= start.getTime()).reduce((s, r) => s + Math.round(r.totals.total), 0);
  });

  constructor() {
    setInterval(() => this.clock.set(Date.now()), 1000);
    // Internet wapas aate hi atke hue orders bhej do
    if (typeof window !== 'undefined') window.addEventListener('online', () => { void this.flush(); });
    effect(() => saveJson('byo3-outbox', this.outbox()));
    effect(() => saveJson('byo3-grouped', this.grouped()));
  }

  /** Tickets arranged for the counter or kitchen: by table, then by customer, or one plain list. */
  groups(list: Order[]): { key: string; label: string; sub: string; orders: Order[] }[] {
    if (!this.grouped()) return [{ key: 'all', label: '', sub: '', orders: list }];
    const map = new Map<string, { key: string; label: string; sub: string; orders: Order[]; table: number }>();
    for (const o of list) {
      const key = `${o.table}|${o.guest.id}`;
      const g = map.get(key) ?? { key, table: o.table, label: `Table ${o.table}`, sub: guestLabel(o.guest) + (o.guest.name && o.guest.seat ? ` · Seat ${o.guest.seat}` : ''), orders: [] };
      g.orders.push(o);
      map.set(key, g);
    }
    return [...map.values()].sort((a, b) => a.table - b.table || a.sub.localeCompare(b.sub));
  }

  // ---------- status ----------
  statusOf(o: Order): Status { return o.status; }
  stageIndex(o: Order): number { return STAGES.findIndex((x) => x.key === o.status); }

  /** Kitchen / counter: order ko aage badhao (placed -> preparing -> served) */
  async setStatus(pk: number, status: Status): Promise<void> {
    this._orders.update((os) => os.map((o) => (o.pk === pk ? { ...o, status, statusAt: Date.now() } : o)));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.orderStatus, { id: pk }), { status });
    } finally {
      await this.refresh();
    }
  }

  minutesLeft(o: Order): number {
    const longest = Math.max(...o.lines.map((l) => this.menu.dish(l.id)?.minutes ?? 10));
    return Math.max(0, Math.ceil(longest - (this.clock() - o.createdAt) / MIN));
  }

  // ---------- guest actions ----------
  /**
   * Cart ko is guest ke naye order ke roop me bhejo. Koi dish "Currently unavailable" ho to server mana kar deta hai
   * (error ka message dish ka naam batata hai).
   *
   * Internet na ho ya server na mile to order phone me SAVE rehta hai aur khud dobara bheja jata hai (null return hota hai).
   * Har order ka ek request id hota hai, isliye dobara bhejne par bhi hotel ko ek hi order milta hai.
   */
  async place(): Promise<Order | null> {
    const lines = this.cart.orderable();
    const table = this.cart.table();
    if (!lines.length || !table) throw new Error('Your cart is empty.');
    const guest = this.me.guest();
    const pending: PendingOrder = {
      rid: uid(),
      slug: this.menu.slug(),
      table,
      k: this.cart.token(),
      note: this.cart.note().trim(),
      guest: { id: guest.id, name: guest.name.trim(), seat: guest.seat },
      items: lines.map((l) => ({ dish_id: Number(l.id), portion_id: Number(l.p), qty: l.qty })),
      lines: lines.map((l) => ({ name: l.dish.name, portion: l.portion.label, qty: l.qty })),
      at: Date.now(),
      tries: 0,
    };
    this.outbox.update((o) => [...o, pending]);
    try {
      return await this.send(pending);
    } catch (e) {
      if (this.retryable(e)) return null; // outbox me hai, aage khud chalega
      throw e;
    }
  }

  private retryable(e: unknown): boolean {
    return e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429);
  }

  /** Ek pending order server ko bhejo. Pakka reject (4xx) ho to outbox se hata ke error throw */
  private async send(p: PendingOrder): Promise<Order> {
    this.inFlight.add(p.rid);
    try {
      const geo: Geo | null = this.menu.hotel().geoMode !== 'off' ? await this.loc.current() : null;
      const order = await this.api.post<Order>(apiUrl(API_CONSTANT.publicOrder, { slug: p.slug }), {
        table: p.table,
        k: p.k,
        note: p.note,
        guest: p.guest,
        request_id: p.rid,
        geo: geo ?? undefined,
        items: p.items,
      });
      this.outbox.update((o) => o.filter((x) => x.rid !== p.rid));
      this._orders.update((os) => [...os.filter((o) => o.pk !== order.pk), order]);
      this._sessions.update((s) => ({ ...s, [p.table]: order.session }));
      void this.refresh();
      return order;
    } catch (e) {
      if (this.retryable(e)) {
        this.outbox.update((o) => o.map((x) => (x.rid === p.rid ? { ...x, tries: x.tries + 1 } : x)));
      } else {
        this.outbox.update((o) => o.filter((x) => x.rid !== p.rid));
        void this.menu.refresh();
      }
      throw e;
    } finally {
      this.inFlight.delete(p.rid);
    }
  }

  /** Atke hue orders dobara bhejo (internet aane par, har poll par, ya "Send now" dabane par) */
  async flush(): Promise<void> {
    if (this.flushing() || !this.outbox().length) return;
    this.flushing.set(true);
    try {
      for (const p of [...this.outbox()]) {
        if (this.inFlight.has(p.rid)) continue;
        if (Date.now() - p.at > MAX_QUEUE_MS) {
          this.outbox.update((o) => o.filter((x) => x.rid !== p.rid));
          this.failed.update((f) => [...f, { rid: p.rid, lines: p.lines, message: 'This order could not reach the hotel in time, so it was not placed. Please order again.' }]);
          continue;
        }
        try {
          await this.send(p);
        } catch (e) {
          if (this.retryable(e)) break; // abhi bhi internet nahi, baad me
          this.failed.update((f) => [...f, { rid: p.rid, lines: p.lines, message: (e as Error).message }]);
        }
      }
    } finally {
      this.flushing.set(false);
    }
  }

  /** "Discard": atka hua order phone se hata do */
  discardPending(rid: string): void { this.outbox.update((o) => o.filter((x) => x.rid !== rid)); }
  dismissFailed(rid: string): void { this.failed.update((f) => f.filter((x) => x.rid !== rid)); }

  /** Counter: galat / hotel ke bahar se aaya order hata do (sirf jab kitchen ne start na kiya ho) */
  async voidOrder(pk: number, reason = ''): Promise<void> {
    try {
      await this.api.post(apiUrl(API_CONSTANT.orderVoid, { id: pk }), { reason });
    } finally {
      await this.refresh();
    }
  }

  /** Same items again, straight into the cart, so "6 more roti" is one tap. */
  reorder(o: Order): void {
    for (const l of o.lines) {
      for (let i = 0; i < l.qty; i++) this.cart.add(l.id, l.p);
    }
  }

  private async raise(type: StaffAlert['type']): Promise<void> {
    const table = this.cart.table();
    const name = this.me.guest().name;
    await this.api.post(apiUrl(API_CONSTANT.publicAlert, { slug: this.menu.slug() }), { table, k: this.cart.token(), type, guest_name: name });
    void this.refresh();
  }
  callWaiter(): Promise<void> { return this.raise('waiter'); }
  requestBill(): Promise<void> { return this.raise('bill'); }

  async resolveAlert(id: string): Promise<void> {
    this._alerts.update((as) => as.filter((a) => a.id !== id));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.alertResolve, { id }));
    } finally {
      await this.refresh();
    }
  }

  // ---------- payment ----------
  /** Counter: ek guest ka alag bill (guestId) ya poore table ka (null). */
  async pay(method: string, table: number, guestId: string | null = null): Promise<Receipt> {
    const receipt = await this.api.post<Receipt>(API_CONSTANT.billPay, { table_number: table, guest_id: guestId ?? undefined, method });
    await this.refresh();
    return receipt;
  }

  /** Customer apne phone se pay kare (sirf jab hotel ne ON kiya ho) */
  async payAsGuest(method: string, scope: 'mine' | 'table'): Promise<Receipt> {
    const receipt = await this.api.post<Receipt>(apiUrl(API_CONSTANT.publicPay, { slug: this.menu.slug() }), {
      table: this.cart.table(), k: this.cart.token(), method, scope, guest_id: this.guestId,
    });
    await this.refresh();
    return receipt;
  }

  /** Free the table for the next guests. */
  async closeTable(table: number, force = false): Promise<void> {
    const t = this.menu.table(table);
    if (!t?.id) return;
    await this.api.post(apiUrl(API_CONSTANT.tableClose, { id: t.id }), { force });
    await this.refresh();
  }
}
