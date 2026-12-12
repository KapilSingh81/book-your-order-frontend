import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Dish } from '../../../customer/data/menu.data';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { DishEditor } from '../dish-editor/dish-editor';

@Component({
  selector: 'app-menu-admin',
  imports: [CurrencyPipe, DishEditor],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './menu-admin.html',
})
export class MenuAdmin {
  readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);

  readonly q = signal('');
  readonly editing = signal<Dish | 'new' | null>(null);
  readonly confirmDelete = signal<string | null>(null);
  readonly newCat = signal('');

  readonly sections = computed(() => {
    const term = this.q().trim().toLowerCase();
    return this.menu.categories()
      .map((c) => ({ ...c, dishes: this.menu.dishes().filter((d) => d.category === c.id && (!term || d.name.toLowerCase().includes(term))) }))
      .filter((s) => s.dishes.length > 0 || (!term && true));
  });
  readonly count = computed(() => this.menu.dishes().length);

  img(d: Dish): string { return this.menu.imageOf(d); }

  async toggle(d: Dish): Promise<void> {
    try {
      await this.menu.setAvailable(d.id, !d.available);
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  async remove(d: Dish): Promise<void> {
    if (this.confirmDelete() !== d.id) {
      this.confirmDelete.set(d.id);
      setTimeout(() => this.confirmDelete.update((v) => (v === d.id ? null : v)), 4000);
      return;
    }
    this.confirmDelete.set(null);
    try {
      await this.menu.deleteDish(d.id);
      this.notify.info(`${d.name} was removed from the menu.`, 'Dish deleted');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  async addCategory(): Promise<void> {
    const n = this.newCat().trim();
    if (!n) return;
    try {
      await this.menu.addCategory(n);
      this.newCat.set('');
      this.notify.success(`${n} added. Now add dishes to it.`, 'Category added');
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  async removeCategory(id: string, name: string): Promise<void> {
    try {
      await this.menu.deleteCategory(id);
      this.notify.info(`${name} was removed.`, 'Category deleted');
    } catch (e) {
      this.notify.warning((e as Error).message, `${name} could not be removed`);
    }
  }
}
