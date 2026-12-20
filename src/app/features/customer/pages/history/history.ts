import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../../shared/CONSTANT/API_CONSTANT';
import { MenuService } from '../../services/menu.service';
import { GuestService } from '../../services/guest.service';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { Receipt } from '../../services/order.service';
import { downloadInvoicePdf } from '../../../shared/utils/invoice-pdf';

/**
 * "Pichhle bill": table clear hone ke baad bhi customer dekh sake kitne ka khaya, aur PDF dobara download kar sake.
 * Is phone ke guest id se server us hotel ke saare paid bills lata hai (sirf is phone ko dikhte hain).
 */
@Component({
  selector: 'app-history',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    <main class="mx-auto w-full max-w-3xl px-4 pb-28 pt-6 sm:px-6 md:pb-12">
      <a [routerLink]="menu.base() + '/bill'" class="inline-flex items-center gap-2 text-sm font-semibold text-forest-800 hover:underline">
        <i class="fa-solid fa-arrow-left text-xs" aria-hidden="true"></i>{{ lang.t('Back to bill', 'बिल पर वापस') }}
      </a>
      <h1 class="mt-3 font-display text-3xl font-extrabold">{{ lang.t('Past bills', 'पुराने बिल') }}</h1>
      <p class="mt-1 text-sm text-muted">
        {{ lang.t('Every bill you paid at ' + hotel().name + ' from this phone. Tap a bill to see what you ate or download it again.',
                  'इस फ़ोन से ' + hotel().name + ' में चुकाए गए सभी बिल। बिल पर टैप करें, क्या खाया देखें या दोबारा डाउनलोड करें।') }}
      </p>

      @if (loading()) {
        <div class="mt-6 space-y-3" aria-busy="true">
          @for (i of [1, 2, 3]; track i) { <div class="h-20 animate-pulse rounded-3xl bg-white"></div> }
        </div>
      } @else if (error()) {
        <div class="mt-6 rounded-3xl border border-chili-500/30 bg-white p-5 text-sm">
          <p class="font-semibold text-chili-600">{{ error() }}</p>
          <button type="button" (click)="load()" class="mt-3 h-10 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white">{{ lang.t('Try again', 'फिर से कोशिश करें') }}</button>
        </div>
      } @else if (!bills().length) {
        <div class="mt-6 rounded-3xl border border-line bg-white p-8 text-center">
          <span class="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-paper text-xl text-forest-800"><i class="fa-solid fa-receipt" aria-hidden="true"></i></span>
          <p class="mt-3 font-display text-lg font-extrabold">{{ lang.t('No past bills yet', 'अभी कोई पुराना बिल नहीं') }}</p>
          <p class="mt-1 text-sm text-muted">{{ lang.t('Once your bill is paid at the counter it will stay here, even after the table is cleared.', 'काउंटर पर बिल चुकाने के बाद वह यहाँ रहेगा, टेबल खाली होने के बाद भी।') }}</p>
          <a [routerLink]="menu.base() + '/menu'" class="mt-4 inline-flex h-11 items-center rounded-xl bg-marigold-400 px-5 text-sm font-extrabold text-forest-950">{{ lang.t('Open menu', 'मेनू खोलें') }}</a>
        </div>
      } @else {
        <div class="mt-5 grid grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white p-4">
            <p class="text-xs font-semibold text-muted">{{ lang.t('Visits', 'विज़िट') }}</p>
            <p class="font-display text-2xl font-extrabold">{{ bills().length }}</p>
          </div>
          <div class="rounded-2xl bg-white p-4">
            <p class="text-xs font-semibold text-muted">{{ lang.t('Total spent', 'कुल खर्च') }}</p>
            <p class="font-display text-2xl font-extrabold">{{ spent() | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</p>
          </div>
        </div>

        <ul class="mt-4 space-y-3">
          @for (b of bills(); track b.pk) {
            <li class="overflow-hidden rounded-3xl border border-line bg-white">
              <button type="button" (click)="toggle(b.pk)" [attr.aria-expanded]="open() === b.pk" class="flex w-full items-center gap-3 p-4 text-left">
                <span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest-900 text-marigold-400"><i class="fa-solid fa-receipt" aria-hidden="true"></i></span>
                <span class="min-w-0 flex-1">
                  <span class="block font-bold">{{ b.paidAt | date: 'EEE, d MMM y · h:mm a' }}</span>
                  <span class="block truncate text-xs text-muted">
                    {{ lang.t('Table') }} {{ b.table }} · {{ lang.t('Bill') }} {{ b.billNo }} · {{ b.guestId ? lang.t('My bill', 'मेरा बिल') : lang.t('Whole table', 'पूरी टेबल') }}
                  </span>
                </span>
                <span class="shrink-0 text-right">
                  <span class="block font-display text-lg font-extrabold">{{ payable(b) | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</span>
                  <i class="fa-solid fa-chevron-down text-xs text-muted transition" [class.rotate-180]="open() === b.pk" aria-hidden="true"></i>
                </span>
              </button>

              @if (open() === b.pk) {
                <div class="border-t border-line px-4 pb-4 pt-3">
                  <ul class="space-y-1.5 text-sm">
                    @for (l of b.lines; track l.id + l.p) {
                      <li class="flex justify-between gap-3">
                        <span class="min-w-0"><span class="font-semibold">{{ l.qty }}×</span> {{ l.name }} <span class="text-muted">{{ l.portion }}</span></span>
                        <span class="shrink-0 tabular-nums">{{ l.price * l.qty | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</span>
                      </li>
                    }
                  </ul>
                  <dl class="mt-3 space-y-1 border-t border-dashed border-line pt-3 text-sm">
                    <div class="flex justify-between text-muted"><dt>{{ lang.t('Subtotal', 'उप-योग') }}</dt><dd class="tabular-nums">{{ b.totals.subtotal | currency: menu.currencyCode() : 'symbol-narrow' : '1.2-2' }}</dd></div>
                    @if (b.totals.discount) { <div class="flex justify-between text-leaf"><dt>{{ lang.t('Discount', 'छूट') }}</dt><dd class="tabular-nums">−{{ b.totals.discount | currency: menu.currencyCode() : 'symbol-narrow' : '1.2-2' }}</dd></div> }
                    @if (b.totals.serviceCharge) { <div class="flex justify-between text-muted"><dt>{{ lang.t('Service charge', 'सर्विस चार्ज') }}</dt><dd class="tabular-nums">{{ b.totals.serviceCharge | currency: menu.currencyCode() : 'symbol-narrow' : '1.2-2' }}</dd></div> }
                    <div class="flex justify-between text-muted"><dt>{{ b.taxLabel || 'GST' }}</dt><dd class="tabular-nums">{{ b.totals.tax | currency: menu.currencyCode() : 'symbol-narrow' : '1.2-2' }}</dd></div>
                    <div class="flex justify-between font-display text-base font-extrabold"><dt>{{ lang.t('Paid', 'भुगतान') }} · {{ b.methodName || b.method }}</dt><dd class="tabular-nums">{{ payable(b) | currency: menu.currencyCode() : 'symbol-narrow' : '1.0-0' }}</dd></div>
                    @if (b.refunded) { <div class="flex justify-between text-chili-600"><dt>{{ lang.t('Refunded', 'वापस') }}</dt><dd class="tabular-nums">{{ b.refunded | currency: menu.currencyCode() : 'symbol-narrow' : '1.2-2' }}</dd></div> }
                  </dl>
                  <button type="button" (click)="download(b)" class="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-forest-900 text-sm font-bold text-white hover:bg-forest-800">
                    <i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i>{{ lang.t('Download PDF bill', 'PDF बिल डाउनलोड करें') }}
                  </button>
                </div>
              }
            </li>
          }
        </ul>
        <p class="mt-4 text-center text-xs text-muted">{{ lang.t('Bills are linked to this phone and browser. Clearing browser data removes this list.', 'बिल इस फ़ोन और ब्राउज़र से जुड़े हैं। ब्राउज़र डेटा मिटाने पर यह सूची हट जाएगी।') }}</p>
      }
    </main>
  `,
})
export class History implements OnInit {
  private readonly api = inject(HttpService);
  readonly menu = inject(MenuService);
  private readonly me = inject(GuestService);
  readonly lang = inject(LanguageService);
  private readonly notify = inject(NotificationService);

  readonly hotel = this.menu.hotel;
  readonly bills = signal<Receipt[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly open = signal<number | null>(null);
  readonly spent = computed(() => this.bills().reduce((s, b) => s + this.payable(b) - (b.refunded || 0), 0));

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    const slug = this.menu.slug();
    if (!slug) { this.loading.set(false); return; }
    this.loading.set(true);
    this.error.set('');
    try {
      const rows = await this.api.get<Receipt[]>(apiUrl(API_CONSTANT.publicHistory, { slug }), { client_id: this.me.guest().id });
      this.bills.set(Array.isArray(rows) ? rows : []);
      if (this.bills().length && this.open() === null) this.open.set(this.bills()[0].pk);
    } catch (e) {
      this.error.set((e as Error).message || this.lang.t('Could not load your bills.', 'बिल लोड नहीं हो पाए।'));
    } finally {
      this.loading.set(false);
    }
  }

  toggle(pk: number): void { this.open.set(this.open() === pk ? null : pk); }

  /** Bill page jaisa hi: total rupaye me round */
  payable(b: Receipt): number { return Math.round(b.totals.total); }

  download(b: Receipt): void {
    const h = this.hotel();
    try {
      downloadInvoicePdf({
        hotelName: h.name,
        hotelAddress: `${h.address}${h.city ? ', ' + h.city : ''}`,
        hotelPhone: h.phone,
        gstin: h.gstin,
        billNo: b.billNo,
        table: b.table,
        dateStr: new Date(b.paidAt).toLocaleString(),
        guestName: b.guestId ? b.guestName : this.lang.t('Whole table', 'पूरी टेबल'),
        currency: h.currencySymbol || 'Rs.',
        lines: b.lines,
        subtotal: b.totals.subtotal,
        discount: b.totals.discount,
        refunded: b.refunded,
        serviceCharge: b.totals.serviceCharge,
        serviceChargeRate: h.serviceChargeRate,
        taxLabel: b.taxLabel || h.taxLabel,
        taxRate: h.taxRate,
        splitTax: h.splitTax,
        tax: b.totals.tax,
        roundOff: this.payable(b) - b.totals.total,
        total: this.payable(b),
        paidBy: b.methodName || b.method,
        footerNote: this.menu.content().billFooterNote,
      });
    } catch {
      this.notify.error(this.lang.t('Could not create the PDF. Please try again.', 'PDF नहीं बन पाया, फिर से कोशिश करें।'));
    }
  }
}
