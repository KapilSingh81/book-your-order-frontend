import { Component, computed, inject, input } from '@angular/core';
import { QrCode } from '../../../staff/components/qr-code/qr-code';
import { MenuService } from '../../services/menu.service';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-qr-art',
  imports: [QrCode],
  templateUrl: './qr-art.html',
})
export class QrArt {
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  readonly table = input(1);

  readonly qrData = computed(() => {
    const t = this.menu.table(this.table());
    if (t && t.token) return this.menu.qrUrl(t);
    return `${this.menu.siteAddress()}/h/${this.menu.hotel().slug}?t=${this.table()}`;
  });
}
