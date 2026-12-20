import { Component, DestroyRef, DOCUMENT, ElementRef, HostListener, computed, effect, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MenuService } from '../../customer/services/menu.service';
import { OrderService } from '../../customer/services/order.service';
import { SoundService } from '../services/sound.service';
import { StaffSession, staffHomeFor } from '../services/staff-session';
import { CallStaff } from '../components/call-staff/call-staff';
import { StaffNotifyService } from '../services/staff-notify.service';
import { PwaService } from '../../shared/services/pwa.service';
import { NotificationService } from '../../shared/services/notification-service/notificaiton';
import { LanguageService } from '../../shared/services/language.service';

interface StaffNavItem { path: string; icon: string; en: string; hi?: string; badge?: boolean; /** icon colour in the light account dropdown */ tone?: string; }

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
  /** Left drawer with every nav item, used below the lg breakpoint */
  readonly navOpen = signal(false);
  readonly hotelName = computed(() => this.session.user()?.hotelName || this.hotel().name);

  /** Same role filtering as before: owner sees everything, kitchen can't open the counter. */
  readonly navItems = computed<StaffNavItem[]>(() => {
    const admin = this.isAdmin();
    const items: StaffNavItem[] = [];
    if (admin) items.push(
      { path: '/staff/admin/dashboard', icon: 'fa-chart-line', en: 'Dashboard' },
      { path: '/staff/admin/reports', icon: 'fa-file-invoice-dollar', en: 'Reports' },
    );
    if (this.canCounter()) items.push({ path: '/staff/counter', icon: 'fa-cash-register', en: 'Counter', badge: true });
    items.push({ path: '/staff/kitchen', icon: 'fa-fire-burner', en: 'Kitchen', badge: true });
    if (admin) items.push(
      { path: '/staff/admin/menu', icon: 'fa-book-open', en: 'Menu' },
      { path: '/staff/admin/tables', icon: 'fa-qrcode', en: 'QR', hi: 'QR' },
      { path: '/staff/admin/staff', icon: 'fa-user-group', en: 'Staff' },
      { path: '/staff/admin/coupons', icon: 'fa-tags', en: 'Offers', hi: 'ऑफ़र' },
      { path: '/staff/admin/hotel', icon: 'fa-sliders', en: 'Studio' },
      { path: '/staff/admin/complaints', icon: 'fa-comment-dots', en: 'Feedback' },
    );
    return items;
  });

  readonly accountLinks = computed<StaffNavItem[]>(() => [
    { path: '/staff/profile', icon: 'fa-user-gear', tone: 'text-forest-700', en: 'Profile & Password' },
    ...(this.isAdmin() ? [{ path: '/staff/admin/plan', icon: 'fa-crown', tone: 'text-marigold-600', en: 'Plan & Upgrade' }] : []),
    { path: '/staff/support', icon: 'fa-headset', tone: 'text-forest-700', en: 'Platform Support' },
    { path: '/staff/guide', icon: 'fa-book', tone: 'text-forest-700', en: 'Guide (EN / हिंदी)', hi: 'गाइड (EN / हिंदी)' },
  ]);

  private readonly doc = inject(DOCUMENT);
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');
  private readonly navClose = viewChild<ElementRef<HTMLButtonElement>>('navClose');
  private loggingOut = false;

  constructor() {
    const slug = this.session.user()?.hotelSlug;
    if (slug) void this.menu.load(slug);
    this.orders.startStaff();
    this.pwa.setManifest({ name: `${this.session.user()?.hotelName || 'Hotel'} - Staff`, shortName: 'Staff', startPath: staffHomeFor(this.session.user()?.role), orientation: 'any' });
    void this.push.init();
    this.destroyRef.onDestroy(() => this.orders.stop());

    // drawer closes on every navigation (incl. back button)
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe(() => this.closeNav(false));
    // lock page scroll behind the open drawer
    effect(() => { this.doc.body.style.overflow = this.navOpen() ? 'hidden' : ''; });
    this.destroyRef.onDestroy(() => { this.doc.body.style.overflow = ''; });
  }

  openNav(): void {
    this.menuOpen.set(false);
    this.navOpen.set(true);
    setTimeout(() => this.navClose()?.nativeElement.focus(), 50);
  }

  closeNav(restoreFocus = true): void {
    if (!this.navOpen()) return;
    this.navOpen.set(false);
    if (restoreFocus) this.navToggle()?.nativeElement.focus();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.navOpen()) this.closeNav();
    else this.menuOpen.set(false);
  }

  /** Drawer is hidden from lg up; don't leave it "open" (and the body locked) after a resize. */
  @HostListener('window:resize')
  onResize(): void {
    if (this.navOpen() && window.innerWidth >= 1024) this.closeNav(false);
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
