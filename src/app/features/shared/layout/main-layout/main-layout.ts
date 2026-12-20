import { Component, DestroyRef, HostListener, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { filter } from 'rxjs';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { CartDrawer } from '../../../customer/components/cart-drawer/cart-drawer';
import { GuestModal } from '../../../customer/components/guest-modal/guest-modal';
import { CartService } from '../../../customer/services/cart.service';
import { MenuService } from '../../../customer/services/menu.service';
import { OrderService } from '../../../customer/services/order.service';
import { NotificationService } from '../../services/notification-service/notificaiton';
import { SoundService } from '../../../staff/services/sound.service';
import { PwaService } from '../../services/pwa.service';
import { ViewportService } from '../../services/viewport.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Header, Footer, CartDrawer, GuestModal, CurrencyPipe],
  templateUrl: './main-layout.html',
})
export class MainLayout {
  readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly menu = inject(MenuService);
  readonly lang = inject(LanguageService);
  private readonly orders = inject(OrderService);
  readonly slug = signal('');
  readonly vp = inject(ViewportService);
  private readonly notify = inject(NotificationService);
  private readonly sound = inject(SoundService);
  private readonly pwa = inject(PwaService);

  readonly activeCount = computed(() => this.orders.myOrders().filter((o) => !this.orders.isTerminal(o)).length + this.orders.outbox().length);
  readonly billDue = computed(() => this.orders.myBill().lines.length > 0);

  @HostListener('document:pointerdown')
  unlockAudio(): void { this.sound.unlock(); }

  private primed = false;
  private readonly known = new Map<number, { status: string; seen: boolean }>();
  private readonly knownVoid = new Set<number>();

  private readonly url = signal(this.router.url);
  readonly isHome = computed(() => /^\/h\/[^/?#]+\/?(\?.*)?(#.*)?$/.test(this.url()));
  readonly showBar = computed(
    () => this.cart.count() > 0 && !this.cart.drawerOpen() && !/\/bill/.test(this.url()),
  );

  retry(): void { void this.menu.load(this.slug()); }

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      this.slug.set(p.get('slug') ?? '');
      void this.menu.load(this.slug());
    });
    this.orders.startCustomer();

    effect(() => {
      const synced = this.orders.synced();
      const mine = this.orders.myOrders();
      const voided = this.orders.myVoided();
      untracked(() => {
        if (!synced) return;
        const tell = (msg: string, title: string, warn = false) => {
          if (!this.primed) return;
          (warn ? this.notify.warning(msg, title) : this.notify.info(msg, title));
          this.sound.chime('alert');
          try { navigator.vibrate?.([120, 60, 120]); } catch { /* not supported */ }
        };
        for (const o of mine) {
          const prev = this.known.get(o.pk);
          if (prev && prev.status !== o.status) {
            const st = this.orders.stageByKey(o.status);
            tell(st.hint || `Status updated to ${st.label}`, `${o.id}: ${st.label}`);
          } else if (prev && !prev.seen && o.seen) {
            tell('The hotel has received your order.', `${o.id} received`);
          }
          this.known.set(o.pk, { status: o.status, seen: !!o.seen });
        }
        for (const o of voided) {
          if (!this.knownVoid.has(o.pk)) {
            this.knownVoid.add(o.pk);
            tell(o.voidReason || 'Cancelled.', `${o.id} was cancelled`, true);
          }
        }
        this.primed = true;
      });
    });

    effect(() => {
      const h = this.menu.hotel();
      const t = this.cart.table();
      if (!h.slug || !this.menu.loaded()) return;
      const q = t ? `?t=${t}&k=${encodeURIComponent(this.cart.token())}` : '';
      this.pwa.setManifest({ name: `${h.name} - Order`, shortName: h.name, startPath: `/h/${h.slug}${q}` });
    });

    this.destroyRef.onDestroy(() => this.orders.stop());
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      const t = Number(p.get('t') ?? p.get('table'));
      if (!t) return;
      const k = p.get('k') ?? '';
      const prevTable = this.cart.table();
      const prevToken = this.cart.token();
      if (prevTable && prevTable !== t) {
        // Nayi table ka QR scan hua: pehle purani table ke orders yahan le aao, phir table badlo
        void this.orders.moveToScannedTable(prevTable, prevToken, t, k).then((moved) => {
          this.cart.setTable(t, k);
          if (moved) this.notify.success(this.lang.t(`Your orders moved to Table ${t}.`, `आपके ऑर्डर टेबल ${t} पर आ गए।`));
          void this.orders.refresh();
        });
        return;
      }
      this.cart.setTable(t, k);
    });
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
      .subscribe((e) => this.url.set((e as NavigationEnd).urlAfterRedirects));
  }
}
