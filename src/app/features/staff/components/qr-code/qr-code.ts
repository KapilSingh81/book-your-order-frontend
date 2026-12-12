import { Component, computed, input } from '@angular/core';
import QRCode from 'qrcode';

export type QrTheme = 'forest' | 'marigold' | 'paper';
export const QR_THEMES: Record<QrTheme, { label: string; bg: string; fg: string; accent: string; ink: string; sub: string }> = {
  forest: { label: 'Forest', bg: '#0c3530', fg: '#072622', accent: '#ffbf3c', ink: '#ffffff', sub: 'rgba(255,255,255,.72)' },
  marigold: { label: 'Marigold', bg: '#ffbf3c', fg: '#072622', accent: '#0c3530', ink: '#072622', sub: 'rgba(7,38,34,.75)' },
  paper: { label: 'Paper', bg: '#f5f7f3', fg: '#0c3530', accent: '#e5384f', ink: '#0c3530', sub: 'rgba(12,53,48,.7)' },
};

/**
 * A real, scannable QR code drawn as SVG.
 * Dark modules are always on a white background with a quiet zone, so phone cameras read it reliably.
 */
@Component({
  selector: 'app-qr-code',
  template: `
    <svg [attr.viewBox]="'0 0 ' + box() + ' ' + box()" class="block h-full w-full" shape-rendering="geometricPrecision" role="img" [attr.aria-label]="label()">
      <rect width="100%" height="100%" fill="#fff" />
      <path [attr.d]="dots()" [attr.fill]="color()" />
      @for (f of finders(); track $index) {
        <rect [attr.x]="f[0] + 0.5" [attr.y]="f[1] + 0.5" width="6" height="6" rx="1.6" fill="none" [attr.stroke]="color()" stroke-width="1" />
        <rect [attr.x]="f[0] + 2" [attr.y]="f[1] + 2" width="3" height="3" rx="0.8" [attr.fill]="color()" />
      }
    </svg>
  `,
  host: { class: 'block' },
})
export class QrCode {
  readonly data = input.required<string>();
  readonly color = input('#0c3530');
  readonly label = input('QR code');

  private readonly size = computed(() => QRCode.create(this.data(), { errorCorrectionLevel: 'M' }).modules.size);
  private readonly matrix = computed(() => QRCode.create(this.data(), { errorCorrectionLevel: 'M' }).modules);
  readonly quiet = 2;
  readonly box = computed(() => this.size() + this.quiet * 2);
  readonly finders = computed(() => {
    const n = this.size(), q = this.quiet;
    return [[q, q], [q + n - 7, q], [q, q + n - 7]];
  });

  /** Square modules for the data area (most reliable to scan); the three corner patterns are drawn separately above. */
  readonly dots = computed(() => {
    const m = this.matrix(), n = this.size(), q = this.quiet;
    const inFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (inFinder(r, c) || !m.get(r, c)) continue;
        d += `M${c + q} ${r + q}h1v1h-1z`;
      }
    }
    return d;
  });
}

/** A stand-alone SVG file of the QR code, for printing on stickers or sending to a print shop. */
export function qrSvgString(text: string, color = '#0c3530', px = 1024): string {
  const m = QRCode.create(text, { errorCorrectionLevel: 'M' }).modules;
  const n = m.size, q = 4;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m.get(r, c)) d += `M${c + q} ${r + q}h1v1h-1z`;
  const t = n + q * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${d}" fill="${color}"/></svg>`;
}
