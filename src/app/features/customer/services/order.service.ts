import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartService, calcTotals, Totals } from './cart.service';
import { GuestService } from './guest.service';
import { loadJson, saveJson } from './local-store';
import { MenuService } from './menu.service';
import { DEFAULT_STAGES, OrderStage } from '../data/menu.data';
import { ApiError, HttpService } from '../../shared/services/http.services.ts/http.services';
import { Geo, LocationService } from './location.service';
import { API_CONSTANT, apiUrl } from '../../shared/CONSTANT/API_CONSTANT';
import { TOKEN_KEY } from '../../shared/services/interceptors/http.interceptor';

export type Status = string;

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
  pk: number;
  id: string;
  table: number;
  session: number;
  round: number;
  createdAt: number;
  lines: OrderLine[];
  note: string;
  guest: GuestRef;
  status: Status;
  statusAt: number;
  paidBill?: string;
  viaQr?: boolean;
  byStaff?: boolean;
  seen?: boolean;
  geo?: 'na' | 'ok' | 'outside' | 'unknown';
  geoDistance?: number | null;
  voided?: boolean;
  voidReason?: string;
}

export interface PendingOrder {
  rid: string;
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

export interface Discount {
  type: 'percent' | 'flat' | 'coupon';
  value?: number;
  code?: string;
  reason?: string;
}

export interface StaffOrder {
  table: number;
  request_id: string;
  note: string;
  guest_id?: string;
  guest_name?: string;
  items: { dish_id: number; portion_id: number; qty: number }[];
}

export interface Receipt {
  pk: number;
  discountReason: string;
  refunded: number;
  billNo: string;
  table: number;
  session: number;
  guestId: string | null;
  guestName: string;
  orderIds: string[];
  paidAt: number;
  method: string;
  methodName?: string;
  taxLabel?: string;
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

export type Stage = OrderStage;
export const STAGES: Stage[] = DEFAULT_STAGES;

export type TableState = 'free' | 'occupied' | 'bill' | 'paid';

export interface GuestSummary {
  id: string;
  name: string;
  seat: number | null;
  items: number;
  total: number;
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
  total: number;
}

export const guestLabel = (g: { name: string; seat: number | null }): string =>
  g.name.trim() || (g.seat ? `Seat ${g.seat}` : 'Guest');

interface Snapshot {
  sessions: Record<string, number>;
  orders: Order[];
  receipts: Receipt[];
  alerts: StaffAlert[];
  todayRefunds?: number;
}

const MIN = 60_000;
const MAX_QUEUE_MS = 30 * MIN;
const uid = (): string => (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ?? `r-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
const POLL_MS = 3500;

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly cart = inject(CartService);
  private readonly menu = inject(MenuService);
  private readonly me = inject(GuestService);
  private readonly api = inject(HttpService);
  private readonly loc = inject(LocationService);

  readonly clock = signal(Date.now());
  readonly stages = this.menu.stages;

  private readonly _orders = signal<Order[]>([]);
  private readonly _sessions = signal<Record<string, number>>({});
  private readonly _receipts = signal<Receipt[]>([]);
  private readonly _alerts = signal<StaffAlert[]>([]);

  private readonly _todayRefunds = signal(0);

  readonly grouped = signal<boolean>(loadJson<boolean>('byo3-grouped', true));
  readonly syncError = signal('');
  readonly synced = signal(false);

  readonly outbox = signal<PendingOrder[]>(loadJson<PendingOrder[]>('byo3-outbox', []));
  readonly failed = signal<FailedOrder[]>([]);
  readonly flushing = signal(false);
  private readonly inFlight = new Set<string>();

  readonly alerts = this._alerts.asReadonly();
  readonly allOrders = this._orders.asReadonly();
  readonly receipts = this._receipts.asReadonly();

  private timer: ReturnType<typeof setInterval> | null = null;
  /** 1s clock for "waited X min" labels: only runs while a customer/staff live screen is open (start/stop) */
  private clockTimer: ReturnType<typeof setInterval> | null = null;
  private sse: EventSource | null = null;
  private sseKey = '';
  private mode: 'customer' | 'staff' | null = null;
  private ticks = 0;
  private busy = false;

  // ---------- live sync ----------
  startCustomer(): void { this.start('customer'); }
  startStaff(): void { this.start('staff'); }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.stopClock();
    this.closeSse();
    this.mode = null;
  }

  private closeSse(): void {
    if (this.sse) {
      this.sse.close();
      this.sse = null;
    }
    this.sseKey = '';
  }

  private sseConnecting = false;

  private async connectSse(): Promise<void> {
    if (typeof EventSource === 'undefined' || !this.mode || this.sseConnecting) return;
    let url = '';
    let key = '';
    if (this.mode === 'staff') {
      let token = '';
      try { token = localStorage.getItem(TOKEN_KEY) ?? ''; } catch { /* ignore */ }
      if (!token) return;
      key = `staff:${token}`;
      if (this.sseKey === key) return;
      // JWT URL me nahi jaata: pehle 60s ka one-time ticket lo, phir stream kholo
      this.sseConnecting = true;
      try {
        const res = await this.api.post<{ ticket: string }>(API_CONSTANT.orderEventsTicket, {});
        if (!res?.ticket || this.mode !== 'staff') return;
        const qs = new URLSearchParams({ ticket: res.ticket, 'ngsw-bypass': 'true' });
        url = `${this.api.baseUrl}${API_CONSTANT.orderEvents}?${qs.toString()}`;
      } catch {
        return; // polling chalta rahega, agle tick pe dobara try
      } finally {
        this.sseConnecting = false;
      }
    } else if (this.cart.table() && this.menu.slug()) {
      const slug = this.menu.slug();
      const table = this.cart.table();
      const k = this.cart.token();
      key = `cust:${slug}:${table}:${k}`;
      const qs = new URLSearchParams({ table: String(table) });
      if (k) qs.set('k', k);
      // long-lived stream: let it go straight to the network, not through the Angular service worker
      qs.set('ngsw-bypass', 'true');
      url = `${this.api.baseUrl}${apiUrl(API_CONSTANT.publicEvents, { slug })}?${qs.toString()}`;
    }
    if (!url || this.sseKey === key) return;
    this.closeSse();
    this.sseKey = key;
    try {
      const es = new EventSource(url);
      es.addEventListener('refresh', () => { void this.refresh(); });
      es.onerror = () => {
        // Staff ticket 60s me expire hota hai, browser ka auto-reconnect fail hoga: band karo, poll loop naya ticket lega
        if (es.readyState === EventSource.CLOSED || this.mode === 'staff') {
          this.closeSse();
        }
      };
      this.sse = es;
    } catch {
      this.closeSse();
    }
  }

  private start(mode: 'customer' | 'staff'): void {
    if (this.mode === mode && this.timer) return;
    this.stop();
    this.mode = mode;
    this.ticks = 0;
    this.startClock();
    void this.connectSse();
    void this.refresh();
    this.timer = setInterval(() => {
      if (document.hidden) return;
      if (this.mode === 'staff') {
        void this.connectSse();
      } else if (this.mode === 'customer' && !this.sse && this.cart.table() && this.menu.slug()) {
        void this.connectSse();
      }
      if (this.sse && this.sse.readyState === EventSource.OPEN) {
        if (++this.ticks % 4 === 0) void this.refresh();
      } else {
        void this.refresh();
      }
    }, POLL_MS);
  }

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
          { k: this.cart.token(), client_id: this.guestId },
        );
        if (++this.ticks % 6 === 0) void this.menu.refresh();
      }
      if (snap) {
        this._orders.set(snap.orders);
        this._sessions.set(snap.sessions);
        this._receipts.set(snap.receipts);
        this._alerts.set(snap.alerts);
        this._todayRefunds.set(snap.todayRefunds ?? 0);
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

  ordersOf(table: number): Order[] {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.table === table && o.session === s && !o.voided).sort((a, b) => b.createdAt - a.createdAt);
  }

  voidedOf(table: number, guestId: string | null = null): Order[] {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.voided && o.table === table && o.session === s && (!guestId || o.guest.id === guestId)).sort((a, b) => b.createdAt - a.createdAt);
  }

  ordersOfGuest(table: number, guestId: string): Order[] {
    return this.ordersOf(table).filter((o) => o.guest.id === guestId);
  }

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
    const h = this.menu.hotel();
    return { lines, totals: calcTotals(lines.reduce((s, l) => s + l.price * l.qty, 0), h.taxRate, h.serviceChargeRate), orderIds };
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
  readonly myPaid = computed(() => this.myOrders().length > 0 && this.myBill().lines.length === 0);

  // ---------- dynamic stage helpers ----------
  readonly initialStageKey = computed(() => this.stages().find((s) => s.is_initial)?.key ?? this.stages()[0]?.key ?? 'placed');
  readonly terminalStageKey = computed(() => this.stages().find((s) => s.is_terminal)?.key ?? this.stages().at(-1)?.key ?? 'served');

  stageByKey(key: string): OrderStage {
    return this.stages().find((s) => s.key === key) ?? this.stages()[0] ?? DEFAULT_STAGES[0];
  }

  stageIndex(o: Order): number {
    const i = this.stages().findIndex((x) => x.key === o.status);
    return i >= 0 ? i : 0;
  }

  nextStageOf(o: Order): OrderStage | null {
    const list = this.stages();
    const i = this.stageIndex(o);
    return i >= 0 && i + 1 < list.length ? list[i + 1] : null;
  }

  isInitial(o: Order): boolean {
    const s = this.stageByKey(o.status);
    return !!s.is_initial || o.status === this.initialStageKey();
  }

  isTerminal(o: Order): boolean {
    const s = this.stageByKey(o.status);
    return !!s.is_terminal || o.status === this.terminalStageKey();
  }

  isCustomerEditable(o: Order): boolean {
    if (o.paidBill || o.voided) return false;
    return !!this.stageByKey(o.status).customer_editable;
  }

  // ---------- staff views (dynamic) ----------
  readonly activeOrders = computed(() => this._orders().filter((o) => o.session === this.sessionOf(o.table) && !o.paidBill && !o.voided));

  ordersForStage(stageKey: string): Order[] {
    const isInit = stageKey === this.initialStageKey();
    const isTerm = stageKey === this.terminalStageKey();
    const rows = this.activeOrders().filter((o) => o.status === stageKey);
    if (isInit) return rows.sort((a, b) => a.createdAt - b.createdAt);
    if (isTerm) return rows.sort((a, b) => b.statusAt - a.statusAt);
    return rows.sort((a, b) => a.statusAt - b.statusAt);
  }

  readonly newOrders = computed(() => this.ordersForStage(this.initialStageKey()));
  readonly cooking = computed(() => {
    const init = this.initialStageKey();
    const term = this.terminalStageKey();
    return this.activeOrders().filter((o) => o.status !== init && o.status !== term).sort((a, b) => a.statusAt - b.statusAt);
  });
  readonly served = computed(() => this.ordersForStage(this.terminalStageKey()));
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
    return this._receipts().filter((r) => r.paidAt >= start.getTime()).reduce((s, r) => s + r.totals.total, 0) - this._todayRefunds();
  });

  private startClock(): void {
    if (this.clockTimer) return;
    this.clock.set(Date.now());
    this.clockTimer = setInterval(() => this.clock.set(Date.now()), 1000);
  }

  private stopClock(): void {
    if (this.clockTimer) clearInterval(this.clockTimer);
    this.clockTimer = null;
  }

  constructor() {
    if (typeof window !== 'undefined') window.addEventListener('online', () => { void this.flush(); });
    effect(() => saveJson('byo3-outbox', this.outbox()));
    effect(() => saveJson('byo3-grouped', this.grouped()));
  }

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

  statusOf(o: Order): Status { return o.status; }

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
      if (this.retryable(e)) return null;
      throw e;
    }
  }

  async editGuestOrder(pk: number, items: { dish_id: number; portion_id: number; qty: number }[], note: string): Promise<Order> {
    const updated = await this.api.put<Order>(apiUrl(API_CONSTANT.publicOrderEdit, { slug: this.menu.slug(), id: pk }), {
      table: this.cart.table(),
      k: this.cart.token(),
      guest_id: this.guestId,
      items,
      note,
    });
    await this.refresh();
    return updated;
  }

  async cancelGuestOrder(pk: number, reason = 'Cancelled by guest'): Promise<void> {
    await this.api.post(apiUrl(API_CONSTANT.publicOrderCancel, { slug: this.menu.slug(), id: pk }), {
      table: this.cart.table(),
      k: this.cart.token(),
      guest_id: this.guestId,
      reason,
    });
    await this.refresh();
  }

  async updateGuestProfile(name: string, seat: number | null, newTable?: number | null, newTableToken = ''): Promise<void> {
    this.me.update({ name: name.trim(), seat });
    const table = this.cart.table();
    if (!table || !this.menu.slug()) return;
    const res = await this.api.patch<{ table: number; token: string }>(
      apiUrl(API_CONSTANT.publicGuest, { slug: this.menu.slug() }),
      {
        table,
        k: this.cart.token(),
        guest: { id: this.guestId, name: name.trim(), seat },
        new_table: newTable ?? undefined,
        new_table_token: newTable ? newTableToken || undefined : undefined,
      },
    );
    if (res?.table && res.table !== table) {
      // Server kabhi doosri table ka token nahi bhejta: naya token wahi hai jo guest ne scan kiya
      this.cart.setTable(res.table, newTableToken);
    }
    await this.refresh();
  }

  /**
   * Guest ne nayi table ka QR scan kiya: pichhli table pe chal rahe uske orders saath le chalo.
   * Pichhli table ka token humare paas hai, nayi ka abhi scan hua -> dono ka saboot server ko milta hai.
   */
  async moveToScannedTable(prevTable: number, prevToken: string, newTable: number, newToken: string): Promise<boolean> {
    const slug = this.menu.slug();
    if (!slug || !prevTable || prevTable === newTable) return false;
    const g = this.me.guest();
    try {
      const res = await this.api.patch<{ table: number; saved?: boolean }>(apiUrl(API_CONSTANT.publicGuest, { slug }), {
        table: prevTable,
        k: prevToken,
        guest: { id: this.guestId, name: g.name, seat: null },
        new_table: newTable,
        new_table_token: newToken || undefined,
      });
      return res?.table === newTable && res.saved !== false;
    } catch {
      return false; // pichhla session band ho chuka ya koi order nahi: koi baat nahi
    }
  }

  private retryable(e: unknown): boolean {
    return e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429);
  }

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
          if (this.retryable(e)) break;
          this.failed.update((f) => [...f, { rid: p.rid, lines: p.lines, message: (e as Error).message }]);
        }
      }
    } finally {
      this.flushing.set(false);
    }
  }

  discardPending(rid: string): void { this.outbox.update((o) => o.filter((x) => x.rid !== rid)); }
  dismissFailed(rid: string): void { this.failed.update((f) => f.filter((x) => x.rid !== rid)); }

  async voidOrder(pk: number, reason = ''): Promise<void> {
    try {
      await this.api.post(apiUrl(API_CONSTANT.orderVoid, { id: pk }), { reason });
    } finally {
      await this.refresh();
    }
  }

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

  async pay(method: string, table: number, guestId: string | null = null, discount?: Discount): Promise<Receipt> {
    const receipt = await this.api.post<Receipt>(API_CONSTANT.billPay, { table_number: table, guest_id: guestId ?? undefined, method, discount });
    await this.refresh();
    return receipt;
  }

  /** Chhoot ke saath kitna banega (kuch save nahi hota) */
  quote(table: number, guestId: string | null, discount: Discount): Promise<{ totals: Totals; reason: string | null }> {
    return this.api.post(API_CONSTANT.billQuote, { table_number: table, guest_id: guestId ?? undefined, discount });
  }

  async changeBillMethod(pk: number, method: string): Promise<void> {
    await this.api.patch(apiUrl(API_CONSTANT.billMethod, { id: pk }), { method });
    await this.refresh();
  }
  async refundBill(pk: number, amount: number, method: string, reason: string): Promise<void> {
    await this.api.post(apiUrl(API_CONSTANT.billRefund, { id: pk }), { amount, method, reason });
    await this.refresh();
  }
  async cancelBill(pk: number, reason: string): Promise<void> {
    await this.api.post(apiUrl(API_CONSTANT.billCancel, { id: pk }), { reason });
    await this.refresh();
  }

  async placeForGuest(order: StaffOrder): Promise<Order> {
    const o = await this.api.post<Order>(API_CONSTANT.orderStaff, order);
    await this.refresh();
    return o;
  }

  async payAsGuest(method: string, scope: 'mine' | 'table'): Promise<Receipt> {
    const receipt = await this.api.post<Receipt>(apiUrl(API_CONSTANT.publicPay, { slug: this.menu.slug() }), {
      table: this.cart.table(), k: this.cart.token(), method, scope, guest_id: this.guestId,
    });
    await this.refresh();
    return receipt;
  }

  async closeTable(table: number, force = false, reason = ''): Promise<void> {
    const t = this.menu.table(table);
    if (!t?.id) return;
    await this.api.post(apiUrl(API_CONSTANT.tableClose, { id: t.id }), { force, reason: force ? reason : undefined });
    await this.refresh();
  }

  async rateDishes(ratings: { dish_id: number; rating: number }[]): Promise<void> {
    if (!this.menu.slug() || !ratings.length) return;
    await this.api.post(apiUrl(API_CONSTANT.publicRateDishes, { slug: this.menu.slug() }), {
      client_id: this.guestId,
      table: this.cart.table() || undefined,
      k: this.cart.token() || undefined,
      ratings,
    });
    await this.menu.refresh(true);
  }
}
