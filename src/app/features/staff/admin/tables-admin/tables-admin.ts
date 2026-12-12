import { Component, computed, inject, signal } from '@angular/core';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { QR_THEMES, QrTheme, qrSvgString } from '../../components/qr-code/qr-code';
import { QrTicket } from '../../components/qr-ticket/qr-ticket';

@Component({
  selector: 'app-tables-admin',
  imports: [QrTicket],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './tables-admin.html',
})
export class TablesAdmin {
  readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);

  readonly themes = (Object.keys(QR_THEMES) as QrTheme[]).map((id) => ({ id, ...QR_THEMES[id] }));
  readonly theme = signal<QrTheme>('forest');
  readonly from = signal('1');
  readonly to = signal('10');
  readonly seats = signal(4);
  readonly picked = signal<Set<number>>(new Set());
  readonly confirmDelete = signal<number | null>(null);

  readonly tables = this.menu.tables;
  readonly selected = computed(() => {
    const p = this.picked();
    const all = this.tables();
    return p.size ? all.filter((t) => p.has(t.number)) : all;
  });
  readonly allPicked = computed(() => this.tables().length > 0 && this.picked().size === this.tables().length);
  readonly address = computed(() => this.menu.siteAddress());

  num(v: string): number { return Math.max(0, Math.min(499, Math.floor(Number(v.replace(/[^\d]/g, '')) || 0))); }

  private async run(job: () => Promise<unknown>): Promise<boolean> {
    try {
      await job();
      return true;
    } catch (e) {
      this.notify.error((e as Error).message);
      return false;
    }
  }

  async add(): Promise<void> {
    const a = this.num(this.from()), b = this.num(this.to());
    if (!a || !b) { this.notify.warning('Enter the first and last table number, e.g. 1 to 10.', 'Table numbers'); return; }
    try {
      const n = await this.menu.addTables(a, b, this.seats());
      this.notify.success(`${n} ${n === 1 ? 'table' : 'tables'} added. Their QR cards are ready below.`, 'Tables added');
    } catch (e) {
      this.notify.info((e as Error).message, 'Nothing added');
    }
  }

  step(n: number, d: number): void {
    const t = this.menu.table(n);
    if (t) void this.run(() => this.menu.updateTable(n, { seats: Math.max(1, Math.min(20, t.seats + d)) }));
  }

  rename(n: number, v: string): void { void this.run(() => this.menu.updateTable(n, { name: v.slice(0, 24) })); }

  toggle(n: number): void {
    this.picked.update((s) => { const c = new Set(s); c.has(n) ? c.delete(n) : c.add(n); return c; });
  }
  toggleAll(): void {
    this.picked.set(this.allPicked() ? new Set() : new Set(this.tables().map((t) => t.number)));
  }

  async newCode(n: number): Promise<void> {
    if (await this.run(() => this.menu.regenerateToken(n))) {
      this.notify.info(`Table ${n} has a new QR link. Print the new card and throw the old one away.`, 'New QR code');
    }
  }

  async remove(n: number): Promise<void> {
    if (this.confirmDelete() !== n) {
      this.confirmDelete.set(n);
      setTimeout(() => this.confirmDelete.update((v) => (v === n ? null : v)), 4000);
      return;
    }
    this.confirmDelete.set(null);
    if (await this.run(() => this.menu.deleteTable(n))) this.picked.update((s) => { const c = new Set(s); c.delete(n); return c; });
  }

  print(): void { window.print(); }

  download(n: number): void {
    const t = this.menu.table(n);
    if (!t) return;
    const svg = qrSvgString(this.menu.qrUrl(t), QR_THEMES[this.theme()].fg === '#072622' ? '#0c3530' : QR_THEMES[this.theme()].fg);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.menu.hotel().slug}-table-${n}-qr.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
