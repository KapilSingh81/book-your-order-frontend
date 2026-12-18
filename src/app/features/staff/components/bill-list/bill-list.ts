import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Receipt } from '../../../customer/services/order.service';
import { MenuService } from '../../../customer/services/menu.service';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { BillFix } from '../bill-fix/bill-fix';

interface HistoryBill extends Receipt {
  voided: boolean; voidReason: string; correctionNote: string;
  refunds: { amount: number; methodName: string; reason: string; at: number }[];
}

/** Counter ka "Bills" tab: ek din ke bill, table khali hone ke baad bhi. Yahin se theek / refund hota hai */
@Component({
  selector: 'app-bill-list',
  imports: [CurrencyPipe, DatePipe, BillFix],
  templateUrl: './bill-list.html',
})
export class BillList {
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly api = inject(HttpService);

  readonly day = signal('');
  readonly search = signal('');
  readonly bills = signal<HistoryBill[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly openPk = signal<number | null>(null);
  private asked = 0;

  constructor() { void this.load(); }

  shown(): HistoryBill[] {
    const q = this.search().trim().toLowerCase();
    return q ? this.bills().filter((b) => `${b.billNo} table ${b.table} ${b.guestName}`.toLowerCase().includes(q)) : this.bills();
  }

  items(b: HistoryBill): string { return b.lines.map((l) => `${l.qty} ${l.name}`).join(', '); }

  setDay(v: string): void { this.day.set(v); void this.load(); }

  async load(): Promise<void> {
    const no = ++this.asked;
    this.loading.set(true);
    this.error.set('');
    try {
      const r = await this.api.get<{ bills: HistoryBill[] }>(API_CONSTANT.billHistory, { from: this.day(), to: this.day() });
      if (no === this.asked) this.bills.set(r.bills);
    } catch (e) {
      if (no === this.asked) this.error.set((e as Error).message);
    } finally {
      if (no === this.asked) this.loading.set(false);
    }
  }
}
