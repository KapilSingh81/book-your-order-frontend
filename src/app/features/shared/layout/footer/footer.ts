import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../../customer/services/menu.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  readonly year = signal(new Date().getFullYear());
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  readonly hotel = this.menu.hotel;
  readonly content = this.menu.content;
  readonly base = this.menu.base;
  readonly taxPct = computed(() => Math.round(this.hotel().taxRate * 10000) / 100);
}
