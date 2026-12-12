import { Injectable, signal } from '@angular/core';
import { loadJson, saveJson } from './local-store';

export interface Guest {
  id: string;
  name: string;
  seat: number | null;
}

const uid = (): string =>
  (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ?? `g-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/**
 * Identifies the person holding this phone. Several guests can sit at one table,
 * and each phone is its own guest with its own orders and its own bill.
 */
@Injectable({ providedIn: 'root' })
export class GuestService {
  readonly guest = signal<Guest>(loadJson<Guest>('byo3-guest', { id: uid(), name: '', seat: null }));

  constructor() {
    saveJson('byo3-guest', this.guest());
  }

  update(patch: Partial<Guest>): void {
    this.guest.update((g) => ({ ...g, ...patch }));
    saveJson('byo3-guest', this.guest());
  }
}
