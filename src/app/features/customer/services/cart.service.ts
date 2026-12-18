import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Dish, Portion } from '../data/menu.data';
import { loadJson, saveJson } from './local-store';
import { MenuService } from './menu.service';

export interface CartLine {
  id: string; // dish id
  p: string; // portion id
  qty: number;
}

export interface Totals {
  subtotal: number;
  /** Sirf counter par lagti hai; server nikalta hai */
  discount?: number;
  serviceCharge: number;
  tax: number;
  total: number;
}

export const calcTotals = (subtotal: number, rate: number, serviceRate = 0): Totals => {
  const sub = Math.round(subtotal * 100) / 100;
  const serviceCharge = Math.round(sub * serviceRate * 100) / 100;
  const tax = Math.round((sub + serviceCharge) * rate * 100) / 100;
  return { subtotal: sub, serviceCharge, tax, total: Math.round((sub + serviceCharge + tax) * 100) / 100 };
};

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly menu = inject(MenuService);
  private readonly _lines = signal<CartLine[]>(loadJson<CartLine[]>('byo3-cart', []));

  readonly table = signal<number>(loadJson<number>('byo3-table', 0));
  /** Secret from the QR link (`k`). Kept with the order so staff can see it came from the printed QR. */
  readonly token = signal<string>(loadJson<string>('byo3-token', ''));
  readonly drawerOpen = signal(false);
  readonly note = signal('');
  readonly lastAdded = signal(0);

  readonly lines = this._lines.asReadonly();
  readonly detailed = computed(() =>
    this._lines()
      .map((l) => {
        const dish = this.menu.dish(l.id);
        const portion = dish?.portions.find((p) => p.id === l.p);
        return { ...l, dish: dish as Dish, portion: portion as Portion };
      })
      .filter((l) => !!l.dish && !!l.portion),
  );
  /** Dishes jo cart me hain par abhi "Currently unavailable" ho gayi (order se pehle hatani padengi) */
  readonly unavailable = computed(() => this.detailed().filter((l) => !l.dish.available));
  readonly orderable = computed(() => this.detailed().filter((l) => l.dish.available));
  readonly count = computed(() => this.detailed().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this.orderable().reduce((s, l) => s + l.portion.price * l.qty, 0));
  readonly totals = computed(() => calcTotals(this.subtotal(), this.menu.hotel().taxRate, this.menu.hotel().serviceChargeRate));

  constructor() {
    effect(() => saveJson('byo3-cart', this._lines()));
    effect(() => saveJson('byo3-table', this.table()));
    effect(() => saveJson('byo3-token', this.token()));
  }

  qty(id: string, p?: string): number {
    return this._lines().filter((l) => l.id === id && (p === undefined || l.p === p)).reduce((n, l) => n + l.qty, 0);
  }

  add(id: string, p: string): void {
    this.change(id, p, 1);
    this.lastAdded.update((n) => n + 1);
  }
  inc(id: string, p: string): void { this.change(id, p, 1); }
  dec(id: string, p: string): void { this.change(id, p, -1); }

  remove(id: string, p: string): void {
    this._lines.update((ls) => ls.filter((l) => !(l.id === id && l.p === p)));
  }

  removeUnavailable(): void {
    const gone = new Set(this.unavailable().map((l) => `${l.id}|${l.p}`));
    this._lines.update((ls) => ls.filter((l) => !gone.has(`${l.id}|${l.p}`)));
  }

  clear(): void {
    this._lines.set([]);
    this.note.set('');
  }

  setTable(n: number, token = ''): void {
    if (Number.isFinite(n) && n > 0 && n < 500) {
      this.table.set(Math.floor(n));
      this.token.set(token);
    }
  }

  open(): void { this.drawerOpen.set(true); }
  close(): void { this.drawerOpen.set(false); }

  private change(id: string, p: string, delta: number): void {
    const dish = this.menu.dish(id);
    if (!dish || !dish.available || !dish.portions.some((x) => x.id === p)) return;
    this._lines.update((ls) => {
      const found = ls.find((l) => l.id === id && l.p === p);
      if (!found) return delta > 0 ? [...ls, { id, p, qty: 1 }] : ls;
      const qty = Math.min(30, found.qty + delta);
      return qty <= 0
        ? ls.filter((l) => !(l.id === id && l.p === p))
        : ls.map((l) => (l.id === id && l.p === p ? { ...l, qty } : l));
    });
  }
}
