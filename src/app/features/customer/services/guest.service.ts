import { Injectable, signal } from '@angular/core';
import { loadJson, saveJson } from './local-store';

export interface Guest {
  id: string;
  name: string;
  seat: number | null;
}

const uid = (): string =>
  (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ?? `g-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

@Injectable({ providedIn: 'root' })
export class GuestService {
  readonly guest = signal<Guest>(loadJson<Guest>('byo3-guest', { id: uid(), name: '', seat: null }));
  readonly modalOpen = signal(false);

  constructor() {
    saveJson('byo3-guest', this.guest());
  }

  update(patch: Partial<Guest>): void {
    this.guest.update((g) => ({ ...g, ...patch }));
    saveJson('byo3-guest', this.guest());
  }

  openModal(): void { this.modalOpen.set(true); }
  closeModal(): void { this.modalOpen.set(false); }
}
