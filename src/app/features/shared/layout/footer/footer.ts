import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../../customer/services/menu.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  readonly year = signal(new Date().getFullYear());
  private readonly menu = inject(MenuService);
  readonly hotel = this.menu.hotel;
  readonly base = this.menu.base;
}
