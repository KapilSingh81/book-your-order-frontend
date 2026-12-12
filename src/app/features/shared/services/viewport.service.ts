import { Injectable, signal } from '@angular/core';

/** Phone (320-767 px) par app jaisa UI, laptop / tablet par pehle wala UI. Tailwind ke `md` breakpoint (768px) ke barabar */
@Injectable({ providedIn: 'root' })
export class ViewportService {
  readonly phone = signal(false);

  constructor() {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767.98px)');
    this.phone.set(mq.matches);
    mq.addEventListener('change', (e) => this.phone.set(e.matches));
  }
}
