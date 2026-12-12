import { Component, computed, inject, input } from '@angular/core';
import { MenuService } from '../../../customer/services/menu.service';
import { TableConfig } from '../../../customer/data/menu.data';
import { QR_THEMES, QrCode, QrTheme } from '../qr-code/qr-code';

/**
 * One printable table card: hotel name, table number and a scannable QR.
 * Everything is sized in container units (cqw) so the card looks the same on screen and on paper.
 */
@Component({
  selector: 'app-qr-ticket',
  imports: [QrCode],
  templateUrl: './qr-ticket.html',
  host: { class: 'block' },
})
export class QrTicket {
  readonly table = input.required<TableConfig>();
  readonly theme = input<QrTheme>('forest');

  private readonly menu = inject(MenuService);
  readonly hotel = this.menu.hotel;
  readonly t = computed(() => QR_THEMES[this.theme()]);
  readonly url = computed(() => this.menu.qrUrl(this.table()));
}
