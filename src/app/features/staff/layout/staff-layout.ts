import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MenuService } from '../../customer/services/menu.service';
import { OrderService } from '../../customer/services/order.service';
import { SoundService } from '../services/sound.service';
import { StaffSession, staffHomeFor } from '../services/staff-session';
import { CallStaff } from '../components/call-staff/call-staff';
import { StaffNotifyService } from '../services/staff-notify.service';
import { PwaService } from '../../shared/services/pwa.service';
import { NotificationService } from '../../shared/services/notification-service/notificaiton';
import { LanguageService } from '../../shared/services/language.service';

@Component({
  selector: 'app-staff-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CallStaff],
  templateUrl: './staff-layout.html',
})
export class StaffLayout {
  readonly orders = inject(OrderService);
  readonly sound = inject(SoundService);
  readonly session = inject(StaffSession);
  readonly push = inject(StaffNotifyService);
  readonly lang = inject(LanguageService);
  readonly menu = inject(MenuService);
  private readonly pwa = inject(PwaService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly hotel = this.menu.hotel;
  readonly customerLink = this.menu.base;
  readonly isAdmin = computed(() => this.session.user()?.role === 'admin');
  /** kitchen staff can't open the counter page (route guard) so hide its tab */
  readonly canCounter = computed(() => this.session.user()?.role !== 'kitchen');
  readonly menuOpen = signal(false);
  private loggingOut = false;

  constructor() {
    const slug = this.session.user()?.hotelSlug;
    if (slug) void this.menu.load(slug);
    this.orders.startStaff();
    this.pwa.setManifest({ name: `${this.session.user()?.hotelName || 'Hotel'} - Staff`, shortName: 'Staff', startPath: staffHomeFor(this.session.user()?.role), orientation: 'any' });
    void this.push.init();
    this.destroyRef.onDestroy(() => this.orders.stop());
  }

  @HostListener('document:pointerdown')
  unlockAudio(): void { this.sound.unlock(); }

  async togglePush(): Promise<void> {
    try {
      if (this.push.enabled()) { await this.push.disable(); this.notify.info('Notifications are off on this device.', 'Notifications'); }
      else { await this.push.enable(); this.notify.success('You will get new orders even when the app is closed.', 'Notifications on'); }
    } catch (e) {
      this.notify.error((e as Error).message, 'Notifications');
    }
  }

  /** Unsubscribes push for this device first (session.logout awaits it, failures ignored), then clears. */
  async logout(): Promise<void> {
    if (this.loggingOut) return;
    this.loggingOut = true;
    this.orders.stop();
    try {
      await this.session.logout();
    } finally {
      this.loggingOut = false;
      void this.router.navigate(['/staff/login']);
    }
  }
}
