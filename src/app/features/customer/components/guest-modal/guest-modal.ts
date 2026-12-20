import { Component, computed, effect, inject, signal } from '@angular/core';
import { GuestService } from '../../services/guest.service';
import { CartService } from '../../services/cart.service';
import { MenuService } from '../../services/menu.service';
import { OrderService } from '../../services/order.service';
import { LanguageService } from '../../../shared/services/language.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

@Component({
  selector: 'app-guest-modal',
  template: `
    @if (me.modalOpen()) {
      <div class="fixed inset-0 z-50 grid place-items-center bg-forest-950/60 p-4 backdrop-blur-xs print:hidden" (click)="me.closeModal()">
        <div class="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl" (click)="$event.stopPropagation()" role="dialog" aria-modal="true" aria-label="Guest settings">
          <div class="flex items-center justify-between gap-3">
            <h2 class="font-display text-xl font-extrabold">{{ lang.t('Your details & table', 'आपकी जानकारी और टेबल') }}</h2>
            <button type="button" (click)="me.closeModal()" class="grid h-9 w-9 place-items-center rounded-full bg-paper hover:bg-line" aria-label="Close">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <p class="mt-1 text-sm text-muted">{{ lang.t('Changes update your live session and future orders.', 'बदलाव आपके मौजूदा सेशन और ऑर्डर पर लागू होंगे।') }}</p>

          <div class="mt-5 space-y-4">
            <label class="block">
              <span class="text-sm font-semibold">{{ lang.t('Your name', 'आपका नाम') }}</span>
              <input type="text" maxlength="40" [value]="name()" (input)="name.set($any($event.target).value)" placeholder="e.g. Rohan" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white" />
            </label>

            @if (seats().length) {
              <div>
                <span class="block text-sm font-semibold">{{ lang.t('Your seat', 'आपकी सीट') }}</span>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  @for (n of seats(); track n) {
                    <button type="button" (click)="seat.set(seat() === n ? null : n)" class="grid h-9 w-9 place-items-center rounded-full border text-sm font-bold transition" [class]="seat() === n ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-700'">{{ n }}</button>
                  }
                </div>
              </div>
            }

            @if (canSwitchTable() && menu.settings().requireQr) {
              <p class="rounded-2xl bg-paper px-4 py-3 text-sm text-muted">
                <i class="fa-solid fa-qrcode mr-1.5 text-forest-800" aria-hidden="true"></i>
                {{ lang.t('Moving to another table? Scan the QR code on your new table. Your orders move with you.', 'दूसरी टेबल पर जा रहे हैं? नई टेबल का QR स्कैन करें, आपके ऑर्डर साथ आ जाएंगे।') }}
              </p>
            } @else if (canSwitchTable()) {
              <div>
                <span class="block text-sm font-semibold">{{ lang.t('Table number', 'टेबल नंबर') }}</span>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  @for (t of menu.tables(); track t.number) {
                    <button type="button" (click)="tableNo.set(t.number)" class="h-9 min-w-9 rounded-full border px-3 text-sm font-bold transition" [class]="tableNo() === t.number ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-700'">{{ t.number }}</button>
                  }
                </div>
              </div>
            }
          </div>

          <div class="mt-6 flex gap-2.5">
            <button type="button" (click)="me.closeModal()" class="h-11 flex-1 rounded-2xl border border-line font-semibold hover:bg-paper">{{ lang.t('Cancel', 'रद्द करें') }}</button>
            <button type="button" (click)="save()" [disabled]="saving()" class="h-11 flex-1 rounded-2xl bg-marigold-400 font-display font-extrabold text-forest-950 hover:bg-marigold-300 disabled:opacity-60">
              {{ saving() ? lang.t('Saving...', 'सेव हो रहा है...') : lang.t('Save changes', 'बदलाव सेव करें') }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class GuestModal {
  readonly me = inject(GuestService);
  readonly cart = inject(CartService);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly orders = inject(OrderService);
  private readonly notify = inject(NotificationService);

  readonly name = signal('');
  readonly seat = signal<number | null>(null);
  readonly tableNo = signal(0);
  readonly saving = signal(false);

  readonly seats = computed(() => Array.from({ length: this.menu.seatsOf(this.tableNo() || this.cart.table()) }, (_, i) => i + 1));
  readonly canSwitchTable = computed(() => this.menu.settings().customerTableSwitch && this.menu.tables().length > 0);

  constructor() {
    effect(() => {
      if (this.me.modalOpen()) {
        this.name.set(this.me.guest().name);
        this.seat.set(this.me.guest().seat);
        this.tableNo.set(this.cart.table());
      }
    });
  }

  async save(): Promise<void> {
    if (this.saving()) return;
    this.saving.set(true);
    try {
      const targetTable = this.canSwitchTable() && !this.menu.settings().requireQr && this.tableNo() && this.tableNo() !== this.cart.table()
        ? this.tableNo()
        : null;
      await this.orders.updateGuestProfile(this.name(), this.seat(), targetTable);
      this.notify.success(this.lang.t('Your details have been updated.', 'आपकी जानकारी अपडेट हो गई है।'), this.lang.t('Saved', 'सेव हुआ'));
      this.me.closeModal();
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.saving.set(false);
    }
  }
}
