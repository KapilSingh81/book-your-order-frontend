import { Injectable } from '@angular/core';
import { DEFAULT_THEME, HotelTheme } from '../../customer/data/menu.data';

/** Adjust hex brightness slightly (-1..1) for derived shades */
const shade = (hex: string, pct: number): string => {
  const n = parseInt(hex.slice(1), 16);
  if (Number.isNaN(n)) return hex;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) + 255 * pct);
  const g = clamp(((n >> 8) & 255) + 255 * pct);
  const b = clamp((n & 255) + 255 * pct);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  apply(theme?: Partial<HotelTheme> | null): void {
    if (typeof document === 'undefined') return;
    const t: HotelTheme = { ...DEFAULT_THEME, ...(theme || {}) };
    const s = document.documentElement.style;
    s.setProperty('--color-forest-900', t.primary);
    s.setProperty('--color-forest-950', t.primaryDark);
    s.setProperty('--color-forest-800', shade(t.primary, 0.06));
    s.setProperty('--color-forest-700', shade(t.primary, 0.12));
    s.setProperty('--color-marigold-400', t.accent);
    s.setProperty('--color-marigold-500', t.accentDark);
    s.setProperty('--color-marigold-300', shade(t.accent, 0.12));
    s.setProperty('--color-marigold-600', shade(t.accentDark, -0.06));
    s.setProperty('--color-paper', t.paper);
    s.setProperty('--color-chili-500', t.danger);
    s.setProperty('--color-chili-600', shade(t.danger, -0.08));
    s.setProperty('--color-leaf', t.success);
  }

  reset(): void {
    this.apply(DEFAULT_THEME);
  }
}
