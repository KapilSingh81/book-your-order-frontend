import {
  CartService,
  calcTotals
} from "./chunk-RISJK3LQ.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  API_CONSTANT,
  ApiError,
  HttpService,
  Injectable,
  apiUrl,
  computed,
  effect,
  inject,
  loadJson,
  saveJson,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5QXLLTL3.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// src/app/features/customer/services/guest.service.ts
var uid = () => globalThis.crypto?.randomUUID?.() ?? `g-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
var GuestService = class _GuestService {
  guest = signal(loadJson("byo3-guest", { id: uid(), name: "", seat: null }), ...ngDevMode ? [{ debugName: "guest" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    saveJson("byo3-guest", this.guest());
  }
  update(patch) {
    this.guest.update((g) => __spreadValues(__spreadValues({}, g), patch));
    saveJson("byo3-guest", this.guest());
  }
  static \u0275fac = function GuestService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GuestService, factory: _GuestService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GuestService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/features/customer/services/location.service.ts
var LocationService = class _LocationService {
  /** Browser location hi nahi de sakta (purana browser / http) */
  supported = typeof navigator !== "undefined" && "geolocation" in navigator;
  current(timeoutMs = 8e3) {
    if (!this.supported)
      return Promise.resolve(null);
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) }), () => resolve(null), { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 2e4 });
    });
  }
  static \u0275fac = function LocationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LocationService, factory: _LocationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/customer/services/order.service.ts
var STAGES = [
  { key: "placed", label: "Order sent", hint: "The kitchen has your order", icon: "fa-paper-plane" },
  { key: "preparing", label: "Preparing", hint: "The kitchen is cooking your food", icon: "fa-fire-burner" },
  { key: "served", label: "Served", hint: "Enjoy your meal", icon: "fa-utensils" }
];
var guestLabel = (g) => g.name.trim() || (g.seat ? `Seat ${g.seat}` : "Guest");
var MIN = 6e4;
var MAX_QUEUE_MS = 30 * MIN;
var uid2 = () => globalThis.crypto?.randomUUID?.() ?? `r-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
var POLL_MS = 3500;
var OrderService = class _OrderService {
  cart = inject(CartService);
  menu = inject(MenuService);
  me = inject(GuestService);
  api = inject(HttpService);
  loc = inject(LocationService);
  clock = signal(Date.now(), ...ngDevMode ? [{ debugName: "clock" }] : (
    /* istanbul ignore next */
    []
  ));
  _orders = signal([], ...ngDevMode ? [{ debugName: "_orders" }] : (
    /* istanbul ignore next */
    []
  ));
  _sessions = signal({}, ...ngDevMode ? [{ debugName: "_sessions" }] : (
    /* istanbul ignore next */
    []
  ));
  _receipts = signal([], ...ngDevMode ? [{ debugName: "_receipts" }] : (
    /* istanbul ignore next */
    []
  ));
  _alerts = signal([], ...ngDevMode ? [{ debugName: "_alerts" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Counter and kitchen: show tickets one after another by time, or grouped by table and customer. */
  grouped = signal(loadJson("byo3-grouped", true), ...ngDevMode ? [{ debugName: "grouped" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Server se aakhri refresh fail hua to message (internet gaya, QR galat, ...) */
  syncError = signal("", ...ngDevMode ? [{ debugName: "syncError" }] : (
    /* istanbul ignore next */
    []
  ));
  synced = signal(false, ...ngDevMode ? [{ debugName: "synced" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Bheje ja rahe / bhejne baaki orders (phone me save rehte hain, app band hone par bhi) */
  outbox = signal(loadJson("byo3-outbox", []), ...ngDevMode ? [{ debugName: "outbox" }] : (
    /* istanbul ignore next */
    []
  ));
  failed = signal([], ...ngDevMode ? [{ debugName: "failed" }] : (
    /* istanbul ignore next */
    []
  ));
  flushing = signal(false, ...ngDevMode ? [{ debugName: "flushing" }] : (
    /* istanbul ignore next */
    []
  ));
  inFlight = /* @__PURE__ */ new Set();
  alerts = this._alerts.asReadonly();
  allOrders = this._orders.asReadonly();
  receipts = this._receipts.asReadonly();
  timer = null;
  mode = null;
  ticks = 0;
  busy = false;
  // ---------- live sync ----------
  startCustomer() {
    this.start("customer");
  }
  startStaff() {
    this.start("staff");
  }
  stop() {
    if (this.timer)
      clearInterval(this.timer);
    this.timer = null;
    this.mode = null;
  }
  start(mode) {
    if (this.mode === mode && this.timer)
      return;
    this.stop();
    this.mode = mode;
    this.ticks = 0;
    void this.refresh();
    this.timer = setInterval(() => {
      if (!document.hidden)
        void this.refresh();
    }, POLL_MS);
  }
  /** Abhi ek baar server se naya data lo (action ke turant baad bhi use hota hai) */
  async refresh() {
    if (this.busy || !this.mode)
      return;
    this.busy = true;
    try {
      let snap = null;
      if (this.mode === "customer" && this.outbox().length)
        void this.flush();
      if (this.mode === "staff") {
        snap = await this.api.get(API_CONSTANT.orderLive);
      } else if (this.cart.table() && this.menu.slug()) {
        snap = await this.api.get(apiUrl(API_CONSTANT.publicTable, { slug: this.menu.slug(), number: this.cart.table() }), { k: this.cart.token() });
        if (++this.ticks % 6 === 0)
          void this.menu.refresh();
      }
      if (snap) {
        this._orders.set(snap.orders);
        this._sessions.set(snap.sessions);
        this._receipts.set(snap.receipts);
        this._alerts.set(snap.alerts);
        this.synced.set(true);
      }
      this.syncError.set("");
    } catch (e) {
      this.syncError.set(e.message);
    } finally {
      this.busy = false;
    }
  }
  // ---------- sessions ----------
  sessionOf(table) {
    return this._sessions()[table] ?? 0;
  }
  /** Orders of the people sitting at this table now (since the table was last cleared). */
  ordersOf(table) {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.table === table && o.session === s && !o.voided).sort((a, b) => b.createdAt - a.createdAt);
  }
  /** Counter ne jo orders hata diye (customer ko "Cancelled by the hotel" dikhane ke liye) */
  voidedOf(table, guestId = null) {
    const s = this.sessionOf(table);
    return this._orders().filter((o) => o.voided && o.table === table && o.session === s && (!guestId || o.guest.id === guestId)).sort((a, b) => b.createdAt - a.createdAt);
  }
  ordersOfGuest(table, guestId) {
    return this.ordersOf(table).filter((o) => o.guest.id === guestId);
  }
  /** Everyone who has ordered at this table, with their own unpaid total. */
  guestsOf(table) {
    const map = /* @__PURE__ */ new Map();
    const orders = [...this.ordersOf(table)].reverse();
    for (const o of orders) {
      const prev = map.get(o.guest.id) ?? { id: o.guest.id, name: o.guest.name, seat: o.guest.seat, items: 0, total: 0, paid: true, orders: 0 };
      const next = __spreadProps(__spreadValues({}, prev), { name: o.guest.name || prev.name, seat: o.guest.seat ?? prev.seat, orders: prev.orders + 1 });
      if (!o.paidBill)
        next.paid = false;
      map.set(o.guest.id, next);
    }
    return [...map.values()].map((g) => {
      const b = this.billFor(table, g.id);
      return __spreadProps(__spreadValues({}, g), { items: b.lines.reduce((n, l) => n + l.qty, 0), total: b.totals.total });
    });
  }
  /** Unpaid lines merged by dish and portion. Pass a guest id for one person's share. */
  billFor(table, guestId = null) {
    const merged = /* @__PURE__ */ new Map();
    const orderIds = [];
    for (const o of this.ordersOf(table)) {
      if (o.paidBill)
        continue;
      if (guestId && o.guest.id !== guestId)
        continue;
      orderIds.push(o.id);
      for (const l of o.lines) {
        const key = `${l.id}|${l.p}`;
        const prev = merged.get(key);
        merged.set(key, prev ? __spreadProps(__spreadValues({}, prev), { qty: prev.qty + l.qty }) : __spreadValues({}, l));
      }
    }
    const lines = [...merged.values()];
    return { lines, totals: calcTotals(lines.reduce((s, l) => s + l.price * l.qty, 0), this.menu.hotel().taxRate), orderIds };
  }
  receiptsOf(table, guestId = null) {
    const s = this.sessionOf(table);
    return this._receipts().filter((r) => r.table === table && r.session === s && (!guestId || r.guestId === null || r.guestId === guestId));
  }
  // ---------- this phone ----------
  get guestId() {
    return this.me.guest().id;
  }
  tableOrders = computed(() => this.ordersOf(this.cart.table()), ...ngDevMode ? [{ debugName: "tableOrders" }] : (
    /* istanbul ignore next */
    []
  ));
  myVoided = computed(() => this.voidedOf(this.cart.table(), this.guestId), ...ngDevMode ? [{ debugName: "myVoided" }] : (
    /* istanbul ignore next */
    []
  ));
  myOrders = computed(() => this.ordersOfGuest(this.cart.table(), this.guestId), ...ngDevMode ? [{ debugName: "myOrders" }] : (
    /* istanbul ignore next */
    []
  ));
  myBill = computed(() => this.billFor(this.cart.table(), this.guestId), ...ngDevMode ? [{ debugName: "myBill" }] : (
    /* istanbul ignore next */
    []
  ));
  tableBill = computed(() => this.billFor(this.cart.table()), ...ngDevMode ? [{ debugName: "tableBill" }] : (
    /* istanbul ignore next */
    []
  ));
  tableGuests = computed(() => this.guestsOf(this.cart.table()), ...ngDevMode ? [{ debugName: "tableGuests" }] : (
    /* istanbul ignore next */
    []
  ));
  myReceipts = computed(() => this.receiptsOf(this.cart.table(), this.guestId), ...ngDevMode ? [{ debugName: "myReceipts" }] : (
    /* istanbul ignore next */
    []
  ));
  myItemCount = computed(() => this.myBill().lines.reduce((n, l) => n + l.qty, 0), ...ngDevMode ? [{ debugName: "myItemCount" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Everything this guest ordered is paid (and they ordered something). */
  myPaid = computed(() => this.myOrders().length > 0 && this.myBill().lines.length === 0, ...ngDevMode ? [{ debugName: "myPaid" }] : (
    /* istanbul ignore next */
    []
  ));
  // ---------- staff views ----------
  activeOrders = computed(() => this._orders().filter((o) => o.session === this.sessionOf(o.table) && !o.paidBill && !o.voided), ...ngDevMode ? [{ debugName: "activeOrders" }] : (
    /* istanbul ignore next */
    []
  ));
  by(status, key) {
    return this.activeOrders().filter((o) => o.status === status).sort((a, b) => a[key] - b[key]);
  }
  /** Naye orders: kitchen ko abhi shuru karna hai */
  newOrders = computed(() => this.by("placed", "createdAt"), ...ngDevMode ? [{ debugName: "newOrders" }] : (
    /* istanbul ignore next */
    []
  ));
  cooking = computed(() => this.by("preparing", "statusAt"), ...ngDevMode ? [{ debugName: "cooking" }] : (
    /* istanbul ignore next */
    []
  ));
  served = computed(() => this.by("served", "statusAt").reverse(), ...ngDevMode ? [{ debugName: "served" }] : (
    /* istanbul ignore next */
    []
  ));
  pendingAlerts = computed(() => this._alerts().filter((a) => !a.done).sort((a, b) => a.at - b.at), ...ngDevMode ? [{ debugName: "pendingAlerts" }] : (
    /* istanbul ignore next */
    []
  ));
  tables = computed(() => this.menu.tables().map((t) => {
    const orders = this.ordersOf(t.number);
    const guests = this.guestsOf(t.number);
    const bill = this.billFor(t.number);
    const asked = this._alerts().some((a) => a.type === "bill" && a.table === t.number && !a.done);
    const live = orders.length > 0;
    const state = !live ? "free" : bill.lines.length === 0 ? "paid" : asked ? "bill" : "occupied";
    return { number: t.number, name: t.name, seats: t.seats, state, orders, guests, items: bill.lines.reduce((s, l) => s + l.qty, 0), total: bill.totals.total };
  }), ...ngDevMode ? [{ debugName: "tables" }] : (
    /* istanbul ignore next */
    []
  ));
  todaySales = computed(() => {
    const start = /* @__PURE__ */ new Date();
    start.setHours(0, 0, 0, 0);
    return this._receipts().filter((r) => r.paidAt >= start.getTime()).reduce((s, r) => s + Math.round(r.totals.total), 0);
  }, ...ngDevMode ? [{ debugName: "todaySales" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    setInterval(() => this.clock.set(Date.now()), 1e3);
    if (typeof window !== "undefined")
      window.addEventListener("online", () => {
        void this.flush();
      });
    effect(() => saveJson("byo3-outbox", this.outbox()));
    effect(() => saveJson("byo3-grouped", this.grouped()));
  }
  /** Tickets arranged for the counter or kitchen: by table, then by customer, or one plain list. */
  groups(list) {
    if (!this.grouped())
      return [{ key: "all", label: "", sub: "", orders: list }];
    const map = /* @__PURE__ */ new Map();
    for (const o of list) {
      const key = `${o.table}|${o.guest.id}`;
      const g = map.get(key) ?? { key, table: o.table, label: `Table ${o.table}`, sub: guestLabel(o.guest) + (o.guest.name && o.guest.seat ? ` \xB7 Seat ${o.guest.seat}` : ""), orders: [] };
      g.orders.push(o);
      map.set(key, g);
    }
    return [...map.values()].sort((a, b) => a.table - b.table || a.sub.localeCompare(b.sub));
  }
  // ---------- status ----------
  statusOf(o) {
    return o.status;
  }
  stageIndex(o) {
    return STAGES.findIndex((x) => x.key === o.status);
  }
  /** Kitchen / counter: order ko aage badhao (placed -> preparing -> served) */
  async setStatus(pk, status) {
    this._orders.update((os) => os.map((o) => o.pk === pk ? __spreadProps(__spreadValues({}, o), { status, statusAt: Date.now() }) : o));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.orderStatus, { id: pk }), { status });
    } finally {
      await this.refresh();
    }
  }
  minutesLeft(o) {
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
  async place() {
    const lines = this.cart.orderable();
    const table = this.cart.table();
    if (!lines.length || !table)
      throw new Error("Your cart is empty.");
    const guest = this.me.guest();
    const pending = {
      rid: uid2(),
      slug: this.menu.slug(),
      table,
      k: this.cart.token(),
      note: this.cart.note().trim(),
      guest: { id: guest.id, name: guest.name.trim(), seat: guest.seat },
      items: lines.map((l) => ({ dish_id: Number(l.id), portion_id: Number(l.p), qty: l.qty })),
      lines: lines.map((l) => ({ name: l.dish.name, portion: l.portion.label, qty: l.qty })),
      at: Date.now(),
      tries: 0
    };
    this.outbox.update((o) => [...o, pending]);
    try {
      return await this.send(pending);
    } catch (e) {
      if (this.retryable(e))
        return null;
      throw e;
    }
  }
  retryable(e) {
    return e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429);
  }
  /** Ek pending order server ko bhejo. Pakka reject (4xx) ho to outbox se hata ke error throw */
  async send(p) {
    this.inFlight.add(p.rid);
    try {
      const geo = this.menu.hotel().geoMode !== "off" ? await this.loc.current() : null;
      const order = await this.api.post(apiUrl(API_CONSTANT.publicOrder, { slug: p.slug }), {
        table: p.table,
        k: p.k,
        note: p.note,
        guest: p.guest,
        request_id: p.rid,
        geo: geo ?? void 0,
        items: p.items
      });
      this.outbox.update((o) => o.filter((x) => x.rid !== p.rid));
      this._orders.update((os) => [...os.filter((o) => o.pk !== order.pk), order]);
      this._sessions.update((s) => __spreadProps(__spreadValues({}, s), { [p.table]: order.session }));
      void this.refresh();
      return order;
    } catch (e) {
      if (this.retryable(e)) {
        this.outbox.update((o) => o.map((x) => x.rid === p.rid ? __spreadProps(__spreadValues({}, x), { tries: x.tries + 1 }) : x));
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
  async flush() {
    if (this.flushing() || !this.outbox().length)
      return;
    this.flushing.set(true);
    try {
      for (const p of [...this.outbox()]) {
        if (this.inFlight.has(p.rid))
          continue;
        if (Date.now() - p.at > MAX_QUEUE_MS) {
          this.outbox.update((o) => o.filter((x) => x.rid !== p.rid));
          this.failed.update((f) => [...f, { rid: p.rid, lines: p.lines, message: "This order could not reach the hotel in time, so it was not placed. Please order again." }]);
          continue;
        }
        try {
          await this.send(p);
        } catch (e) {
          if (this.retryable(e))
            break;
          this.failed.update((f) => [...f, { rid: p.rid, lines: p.lines, message: e.message }]);
        }
      }
    } finally {
      this.flushing.set(false);
    }
  }
  /** "Discard": atka hua order phone se hata do */
  discardPending(rid) {
    this.outbox.update((o) => o.filter((x) => x.rid !== rid));
  }
  dismissFailed(rid) {
    this.failed.update((f) => f.filter((x) => x.rid !== rid));
  }
  /** Counter: galat / hotel ke bahar se aaya order hata do (sirf jab kitchen ne start na kiya ho) */
  async voidOrder(pk, reason = "") {
    try {
      await this.api.post(apiUrl(API_CONSTANT.orderVoid, { id: pk }), { reason });
    } finally {
      await this.refresh();
    }
  }
  /** Same items again, straight into the cart, so "6 more roti" is one tap. */
  reorder(o) {
    for (const l of o.lines) {
      for (let i = 0; i < l.qty; i++)
        this.cart.add(l.id, l.p);
    }
  }
  async raise(type) {
    const table = this.cart.table();
    const name = this.me.guest().name;
    await this.api.post(apiUrl(API_CONSTANT.publicAlert, { slug: this.menu.slug() }), { table, k: this.cart.token(), type, guest_name: name });
    void this.refresh();
  }
  callWaiter() {
    return this.raise("waiter");
  }
  requestBill() {
    return this.raise("bill");
  }
  async resolveAlert(id) {
    this._alerts.update((as) => as.filter((a) => a.id !== id));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.alertResolve, { id }));
    } finally {
      await this.refresh();
    }
  }
  // ---------- payment ----------
  /** Counter: ek guest ka alag bill (guestId) ya poore table ka (null). */
  async pay(method, table, guestId = null) {
    const receipt = await this.api.post(API_CONSTANT.billPay, { table_number: table, guest_id: guestId ?? void 0, method });
    await this.refresh();
    return receipt;
  }
  /** Customer apne phone se pay kare (sirf jab hotel ne ON kiya ho) */
  async payAsGuest(method, scope) {
    const receipt = await this.api.post(apiUrl(API_CONSTANT.publicPay, { slug: this.menu.slug() }), {
      table: this.cart.table(),
      k: this.cart.token(),
      method,
      scope,
      guest_id: this.guestId
    });
    await this.refresh();
    return receipt;
  }
  /** Free the table for the next guests. */
  async closeTable(table, force = false) {
    const t = this.menu.table(table);
    if (!t?.id)
      return;
    await this.api.post(apiUrl(API_CONSTANT.tableClose, { id: t.id }), { force });
    await this.refresh();
  }
  static \u0275fac = function OrderService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  GuestService,
  STAGES,
  guestLabel,
  OrderService
};
//# sourceMappingURL=chunk-RULYDL4B.js.map
