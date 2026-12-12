import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  Injectable,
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

// src/app/features/customer/services/cart.service.ts
var calcTotals = (subtotal, rate) => {
  const tax = Math.round(subtotal * rate * 100) / 100;
  return { subtotal, tax, total: Math.round((subtotal + tax) * 100) / 100 };
};
var CartService = class _CartService {
  menu = inject(MenuService);
  _lines = signal(loadJson("byo3-cart", []), ...ngDevMode ? [{ debugName: "_lines" }] : (
    /* istanbul ignore next */
    []
  ));
  table = signal(loadJson("byo3-table", 0), ...ngDevMode ? [{ debugName: "table" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Secret from the QR link (`k`). Kept with the order so staff can see it came from the printed QR. */
  token = signal(loadJson("byo3-token", ""), ...ngDevMode ? [{ debugName: "token" }] : (
    /* istanbul ignore next */
    []
  ));
  drawerOpen = signal(false, ...ngDevMode ? [{ debugName: "drawerOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  note = signal("", ...ngDevMode ? [{ debugName: "note" }] : (
    /* istanbul ignore next */
    []
  ));
  lastAdded = signal(0, ...ngDevMode ? [{ debugName: "lastAdded" }] : (
    /* istanbul ignore next */
    []
  ));
  lines = this._lines.asReadonly();
  detailed = computed(() => this._lines().map((l) => {
    const dish = this.menu.dish(l.id);
    const portion = dish?.portions.find((p) => p.id === l.p);
    return __spreadProps(__spreadValues({}, l), { dish, portion });
  }).filter((l) => !!l.dish && !!l.portion), ...ngDevMode ? [{ debugName: "detailed" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Dishes jo cart me hain par abhi "Currently unavailable" ho gayi (order se pehle hatani padengi) */
  unavailable = computed(() => this.detailed().filter((l) => !l.dish.available), ...ngDevMode ? [{ debugName: "unavailable" }] : (
    /* istanbul ignore next */
    []
  ));
  orderable = computed(() => this.detailed().filter((l) => l.dish.available), ...ngDevMode ? [{ debugName: "orderable" }] : (
    /* istanbul ignore next */
    []
  ));
  count = computed(() => this.detailed().reduce((n, l) => n + l.qty, 0), ...ngDevMode ? [{ debugName: "count" }] : (
    /* istanbul ignore next */
    []
  ));
  subtotal = computed(() => this.orderable().reduce((s, l) => s + l.portion.price * l.qty, 0), ...ngDevMode ? [{ debugName: "subtotal" }] : (
    /* istanbul ignore next */
    []
  ));
  totals = computed(() => calcTotals(this.subtotal(), this.menu.hotel().taxRate), ...ngDevMode ? [{ debugName: "totals" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => saveJson("byo3-cart", this._lines()));
    effect(() => saveJson("byo3-table", this.table()));
    effect(() => saveJson("byo3-token", this.token()));
  }
  qty(id, p) {
    return this._lines().filter((l) => l.id === id && (p === void 0 || l.p === p)).reduce((n, l) => n + l.qty, 0);
  }
  add(id, p) {
    this.change(id, p, 1);
    this.lastAdded.update((n) => n + 1);
  }
  inc(id, p) {
    this.change(id, p, 1);
  }
  dec(id, p) {
    this.change(id, p, -1);
  }
  remove(id, p) {
    this._lines.update((ls) => ls.filter((l) => !(l.id === id && l.p === p)));
  }
  removeUnavailable() {
    const gone = new Set(this.unavailable().map((l) => `${l.id}|${l.p}`));
    this._lines.update((ls) => ls.filter((l) => !gone.has(`${l.id}|${l.p}`)));
  }
  clear() {
    this._lines.set([]);
    this.note.set("");
  }
  setTable(n, token = "") {
    if (Number.isFinite(n) && n > 0 && n < 500) {
      this.table.set(Math.floor(n));
      this.token.set(token);
    }
  }
  open() {
    this.drawerOpen.set(true);
  }
  close() {
    this.drawerOpen.set(false);
  }
  change(id, p, delta) {
    const dish = this.menu.dish(id);
    if (!dish || !dish.available || !dish.portions.some((x) => x.id === p))
      return;
    this._lines.update((ls) => {
      const found = ls.find((l) => l.id === id && l.p === p);
      if (!found)
        return delta > 0 ? [...ls, { id, p, qty: 1 }] : ls;
      const qty = Math.min(30, found.qty + delta);
      return qty <= 0 ? ls.filter((l) => !(l.id === id && l.p === p)) : ls.map((l) => l.id === id && l.p === p ? __spreadProps(__spreadValues({}, l), { qty }) : l);
    });
  }
  static \u0275fac = function CartService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  calcTotals,
  CartService
};
//# sourceMappingURL=chunk-RISJK3LQ.js.map
