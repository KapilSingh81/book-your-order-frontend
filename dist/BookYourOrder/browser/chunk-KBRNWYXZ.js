import {
  StaffNotifyService
} from "./chunk-ES352B5E.js";
import {
  PwaService
} from "./chunk-OUWKJ75M.js";
import {
  SoundService
} from "./chunk-C3VQB6PZ.js";
import {
  OrderService
} from "./chunk-RULYDL4B.js";
import "./chunk-RISJK3LQ.js";
import {
  NotificationService
} from "./chunk-55K2STA3.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  Component,
  DestroyRef,
  HostListener,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  StaffSession,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/layout/staff-layout.ts
function StaffLayout_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.orders.newOrders().length);
  }
}
function StaffLayout_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.orders.newOrders().length);
  }
}
function StaffLayout_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275text(2, " Menu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 30);
    \u0275\u0275element(4, "i", 31);
    \u0275\u0275text(5, " QR");
    \u0275\u0275elementStart(6, "span", 25);
    \u0275\u0275text(7, "\xA0codes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 32);
    \u0275\u0275element(9, "i", 33);
    \u0275\u0275text(10, " Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 34);
    \u0275\u0275element(12, "i", 35);
    \u0275\u0275text(13, " Hotel");
    \u0275\u0275elementEnd();
  }
}
function StaffLayout_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 20);
  }
}
function StaffLayout_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "a", 36);
    \u0275\u0275element(2, "i", 37);
    \u0275\u0275text(3, " Open the guest view");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 38);
    \u0275\u0275listener("click", function StaffLayout_Conditional_36_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.logout());
    });
    \u0275\u0275element(5, "i", 39);
    \u0275\u0275text(6, " Sign out");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.customerLink());
  }
}
var StaffLayout = class _StaffLayout {
  orders = inject(OrderService);
  sound = inject(SoundService);
  session = inject(StaffSession);
  push = inject(StaffNotifyService);
  pwa = inject(PwaService);
  notify = inject(NotificationService);
  router = inject(Router);
  menu = inject(MenuService);
  destroyRef = inject(DestroyRef);
  hotel = this.menu.hotel;
  customerLink = this.menu.base;
  isAdmin = computed(() => this.session.user()?.role === "admin", ...ngDevMode ? [{ debugName: "isAdmin" }] : (
    /* istanbul ignore next */
    []
  ));
  menuOpen = signal(false, ...ngDevMode ? [{ debugName: "menuOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    const slug = this.session.user()?.hotelSlug;
    if (slug)
      void this.menu.load(slug);
    this.orders.startStaff();
    this.pwa.setManifest({ name: `${this.session.user()?.hotelName || "Hotel"} - Staff`, shortName: "Staff", startPath: "/staff/counter" });
    void this.push.init();
    this.destroyRef.onDestroy(() => this.orders.stop());
  }
  unlockAudio() {
    this.sound.unlock();
  }
  async togglePush() {
    try {
      if (this.push.enabled()) {
        await this.push.disable();
        this.notify.info("Notifications are off on this device.", "Notifications");
      } else {
        await this.push.enable();
        this.notify.success("You will get new orders even when the app is closed.", "Notifications on");
      }
    } catch (e) {
      this.notify.error(e.message, "Notifications");
    }
  }
  logout() {
    this.orders.stop();
    this.session.logout();
    this.router.navigate(["/staff/login"]);
  }
  static \u0275fac = function StaffLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffLayout, selectors: [["app-staff-layout"]], hostBindings: function StaffLayout_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("pointerdown", function StaffLayout_pointerdown_HostBindingHandler() {
        return ctx.unlockAudio();
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 38, vars: 25, consts: [[1, "flex", "min-h-screen", "flex-col", "bg-paper"], [1, "sticky", "top-0", "z-40", "bg-forest-950", "text-white", "shadow-lg", "print:hidden"], [1, "mx-auto", "flex", "min-h-16", "max-w-[1600px]", "flex-wrap", "items-center", "gap-x-2", "gap-y-1", "px-3", "py-2", "sm:gap-3", "sm:px-6", "sm:py-0"], ["routerLink", "/staff", "aria-label", "Staff home", 1, "flex", "items-center", "gap-2.5", "max-[400px]:hidden"], ["src", "images/logo.svg", "alt", "", "width", "36", "height", "36", 1, "h-9", "w-9"], [1, "hidden", "font-display", "text-base", "font-extrabold", "leading-none", "sm:block"], [1, "mt-1", "block", "text-[11px]", "font-medium", "text-white/60"], ["aria-label", "Staff", 1, "no-scrollbar", "order-last", "-mx-1", "flex", "w-full", "items-center", "gap-1", "overflow-x-auto", "px-1", "pb-1", "sm:order-none", "sm:mx-0", "sm:ml-6", "sm:w-auto", "sm:min-w-0", "sm:p-0"], ["routerLink", "/staff/counter", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "relative", "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-cash-register", "max-[400px]:hidden"], [1, "grid", "h-5", "min-w-5", "place-items-center", "rounded-full", "bg-chili-500", "px-1", "text-[11px]", "font-bold", "text-white"], ["routerLink", "/staff/kitchen", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "relative", "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-fire-burner", "max-[400px]:hidden"], [1, "ml-auto", "flex", "shrink-0", "items-center", "gap-1.5", "sm:gap-2"], [1, "hidden", "items-center", "gap-2", "rounded-full", "bg-white/10", "px-3", "py-1.5", "text-xs", "font-semibold", "md:inline-flex", 3, "title"], [1, "relative", "flex", "h-2", "w-2"], [1, "ring", "absolute", "inset-0", "rounded-full"], [1, "relative", "h-2", "w-2", "rounded-full"], ["type", "button", 1, "relative", "grid", "h-10", "w-10", "place-items-center", "rounded-full", "bg-white/10", "transition", "hover:bg-white/20", 3, "click", "disabled", "title"], [1, "fa-solid"], [1, "absolute", "right-1.5", "top-1.5", "h-2.5", "w-2.5", "rounded-full", "bg-chili-500", "ring-2", "ring-forest-950"], ["type", "button", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "bg-white/10", "transition", "hover:bg-white/20", "max-[340px]:hidden", 3, "click", "title"], [1, "relative"], ["type", "button", "aria-haspopup", "menu", 1, "inline-flex", "h-10", "items-center", "gap-2", "rounded-full", "bg-white/10", "px-3", "text-sm", "font-semibold", "sm:pr-4", "transition", "hover:bg-white/20", 3, "click"], [1, "fa-solid", "fa-circle-user", "text-marigold-400"], [1, "hidden", "sm:inline"], [1, "fa-solid", "fa-chevron-down", "hidden", "text-[10px]", "text-white/60", "sm:inline"], ["role", "menu", 1, "absolute", "right-0", "top-12", "z-50", "w-72", "rounded-2xl", "bg-white", "p-2", "text-ink", "shadow-2xl", "ring-1", "ring-line"], ["routerLink", "/staff/admin/menu", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-book-open", "max-[400px]:hidden"], ["routerLink", "/staff/admin/tables", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-qrcode", "max-[400px]:hidden"], ["routerLink", "/staff/admin/staff", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-user-group", "max-[400px]:hidden"], ["routerLink", "/staff/admin/hotel", "routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "inline-flex", "h-10", "items-center", "gap-1.5", "rounded-full", "px-2.5", "text-sm", "font-bold", "text-white/85", "sm:gap-2", "sm:px-4", "transition", "hover:bg-white/10"], [1, "fa-solid", "fa-store", "max-[400px]:hidden"], ["target", "_blank", "role", "menuitem", 1, "flex", "items-center", "gap-3", "rounded-xl", "px-3", "py-3", "text-sm", "font-semibold", "hover:bg-paper", 3, "routerLink"], [1, "fa-solid", "fa-qrcode", "w-4", "text-forest-700"], ["type", "button", "role", "menuitem", 1, "flex", "w-full", "items-center", "gap-3", "rounded-xl", "px-3", "py-3", "text-left", "text-sm", "font-semibold", "text-chili-600", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-right-from-bracket", "w-4"]], template: function StaffLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "a", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6);
      \u0275\u0275elementStart(7, "span", 6);
      \u0275\u0275text(8, "Staff screens");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "nav", 7)(10, "a", 8);
      \u0275\u0275element(11, "i", 9);
      \u0275\u0275text(12, " Counter ");
      \u0275\u0275conditionalCreate(13, StaffLayout_Conditional_13_Template, 2, 1, "span", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 11);
      \u0275\u0275element(15, "i", 12);
      \u0275\u0275text(16, " Kitchen ");
      \u0275\u0275conditionalCreate(17, StaffLayout_Conditional_17_Template, 2, 1, "span", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, StaffLayout_Conditional_18_Template, 14, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 13)(20, "span", 14)(21, "span", 15);
      \u0275\u0275element(22, "span", 16)(23, "span", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "button", 18);
      \u0275\u0275listener("click", function StaffLayout_Template_button_click_25_listener() {
        return ctx.togglePush();
      });
      \u0275\u0275element(26, "i", 19);
      \u0275\u0275conditionalCreate(27, StaffLayout_Conditional_27_Template, 1, 0, "span", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 21);
      \u0275\u0275listener("click", function StaffLayout_Template_button_click_28_listener() {
        return ctx.sound.toggle();
      });
      \u0275\u0275element(29, "i", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 22)(31, "button", 23);
      \u0275\u0275listener("click", function StaffLayout_Template_button_click_31_listener() {
        return ctx.menuOpen.set(!ctx.menuOpen());
      });
      \u0275\u0275element(32, "i", 24);
      \u0275\u0275elementStart(33, "span", 25);
      \u0275\u0275text(34);
      \u0275\u0275elementEnd();
      \u0275\u0275element(35, "i", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(36, StaffLayout_Conditional_36_Template, 7, 1, "div", 27);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(37, "router-outlet");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_19_0;
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ((tmp_0_0 = ctx.session.user()) == null ? null : tmp_0_0.hotelName) || ctx.hotel().name, " ");
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.orders.newOrders().length ? 13 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.orders.newOrders().length ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isAdmin() ? 18 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("title", ctx.orders.syncError() || "Orders arrive instantly");
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.orders.syncError() ? "bg-chili-500" : "bg-leaf");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.orders.syncError() ? "bg-chili-500" : "bg-leaf");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.orders.syncError() ? "Offline" : "Live", " ");
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.push.busy())("title", ctx.push.enabled() ? "Phone notifications on" : ctx.push.supported ? "Turn on phone notifications" : "Notifications work in the installed app on https");
      \u0275\u0275attribute("aria-pressed", ctx.push.enabled())("aria-label", ctx.push.enabled() ? "Turn phone notifications off" : "Turn phone notifications on");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.push.enabled() ? "fa-bell text-marigold-400" : "fa-bell-slash text-white/60");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.push.enabled() && ctx.push.supported ? 27 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("title", ctx.sound.enabled() ? "Sound on" : "Sound off");
      \u0275\u0275attribute("aria-pressed", ctx.sound.enabled())("aria-label", ctx.sound.enabled() ? "Turn order sound off" : "Turn order sound on");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.sound.enabled() ? "fa-volume-high" : "fa-volume-xmark text-white/50");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-expanded", ctx.menuOpen());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate((tmp_19_0 = ctx.session.user()) == null ? null : tmp_19_0.name);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.menuOpen() ? 36 : -1);
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffLayout, [{
    type: Component,
    args: [{ selector: "app-staff-layout", imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `<div class="flex min-h-screen flex-col bg-paper">
  <header class="sticky top-0 z-40 bg-forest-950 text-white shadow-lg print:hidden">
    <div class="mx-auto flex min-h-16 max-w-[1600px] flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 sm:gap-3 sm:px-6 sm:py-0">
      <a routerLink="/staff" class="flex items-center gap-2.5 max-[400px]:hidden" aria-label="Staff home">
        <img src="images/logo.svg" alt="" class="h-9 w-9" width="36" height="36" />
        <span class="hidden font-display text-base font-extrabold leading-none sm:block">
          {{ session.user()?.hotelName || hotel().name }}
          <span class="mt-1 block text-[11px] font-medium text-white/60">Staff screens</span>
        </span>
      </a>

      <nav class="no-scrollbar order-last -mx-1 flex w-full items-center gap-1 overflow-x-auto px-1 pb-1 sm:order-none sm:mx-0 sm:ml-6 sm:w-auto sm:min-w-0 sm:p-0" aria-label="Staff">
        <a routerLink="/staff/counter" routerLinkActive="!bg-marigold-400 !text-forest-950" class="relative inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10">
          <i class="fa-solid fa-cash-register max-[400px]:hidden"></i> Counter
          @if (orders.newOrders().length) {
            <span class="grid h-5 min-w-5 place-items-center rounded-full bg-chili-500 px-1 text-[11px] font-bold text-white">{{ orders.newOrders().length }}</span>
          }
        </a>
        <a routerLink="/staff/kitchen" routerLinkActive="!bg-marigold-400 !text-forest-950" class="relative inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10">
          <i class="fa-solid fa-fire-burner max-[400px]:hidden"></i> Kitchen
          @if (orders.newOrders().length) {
            <span class="grid h-5 min-w-5 place-items-center rounded-full bg-chili-500 px-1 text-[11px] font-bold text-white">{{ orders.newOrders().length }}</span>
          }
        </a>
        @if (isAdmin()) {
          <a routerLink="/staff/admin/menu" routerLinkActive="!bg-marigold-400 !text-forest-950" class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10"><i class="fa-solid fa-book-open max-[400px]:hidden"></i> Menu</a>
          <a routerLink="/staff/admin/tables" routerLinkActive="!bg-marigold-400 !text-forest-950" class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10"><i class="fa-solid fa-qrcode max-[400px]:hidden"></i> QR<span class="hidden sm:inline">&nbsp;codes</span></a>
          <a routerLink="/staff/admin/staff" routerLinkActive="!bg-marigold-400 !text-forest-950" class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10"><i class="fa-solid fa-user-group max-[400px]:hidden"></i> Staff</a>
          <a routerLink="/staff/admin/hotel" routerLinkActive="!bg-marigold-400 !text-forest-950" class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold text-white/85 sm:gap-2 sm:px-4 transition hover:bg-white/10"><i class="fa-solid fa-store max-[400px]:hidden"></i> Hotel</a>
        }
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <span class="hidden items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold md:inline-flex" [title]="orders.syncError() || 'Orders arrive instantly'">
          <span class="relative flex h-2 w-2"><span class="ring absolute inset-0 rounded-full" [class]="orders.syncError() ? 'bg-chili-500' : 'bg-leaf'"></span><span class="relative h-2 w-2 rounded-full" [class]="orders.syncError() ? 'bg-chili-500' : 'bg-leaf'"></span></span>
          {{ orders.syncError() ? 'Offline' : 'Live' }}
        </span>
        <button type="button" (click)="togglePush()" [disabled]="push.busy()" class="relative grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" [attr.aria-pressed]="push.enabled()" [attr.aria-label]="push.enabled() ? 'Turn phone notifications off' : 'Turn phone notifications on'" [title]="push.enabled() ? 'Phone notifications on' : push.supported ? 'Turn on phone notifications' : 'Notifications work in the installed app on https'">
          <i class="fa-solid" [class]="push.enabled() ? 'fa-bell text-marigold-400' : 'fa-bell-slash text-white/60'"></i>
          @if (!push.enabled() && push.supported) { <span class="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-chili-500 ring-2 ring-forest-950"></span> }
        </button>
        <button type="button" (click)="sound.toggle()" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 max-[340px]:hidden" [attr.aria-pressed]="sound.enabled()" [attr.aria-label]="sound.enabled() ? 'Turn order sound off' : 'Turn order sound on'" [title]="sound.enabled() ? 'Sound on' : 'Sound off'">
          <i class="fa-solid" [class]="sound.enabled() ? 'fa-volume-high' : 'fa-volume-xmark text-white/50'"></i>
        </button>

        <div class="relative">
          <button type="button" (click)="menuOpen.set(!menuOpen())" class="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-3 text-sm font-semibold sm:pr-4 transition hover:bg-white/20" [attr.aria-expanded]="menuOpen()" aria-haspopup="menu">
            <i class="fa-solid fa-circle-user text-marigold-400"></i>
            <span class="hidden sm:inline">{{ session.user()?.name }}</span>
            <i class="fa-solid fa-chevron-down hidden text-[10px] text-white/60 sm:inline"></i>
          </button>
          @if (menuOpen()) {
            <div class="absolute right-0 top-12 z-50 w-72 rounded-2xl bg-white p-2 text-ink shadow-2xl ring-1 ring-line" role="menu">
              <a [routerLink]="customerLink()" target="_blank" class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold hover:bg-paper" role="menuitem"><i class="fa-solid fa-qrcode w-4 text-forest-700"></i> Open the guest view</a>
              <button type="button" (click)="logout()" class="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-chili-600 hover:bg-paper" role="menuitem"><i class="fa-solid fa-right-from-bracket w-4"></i> Sign out</button>
            </div>
          }
        </div>
      </div>
    </div>
  </header>
  <router-outlet />
</div>
` }]
  }], () => [], { unlockAudio: [{
    type: HostListener,
    args: ["document:pointerdown"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffLayout, { className: "StaffLayout", filePath: "src/app/features/staff/layout/staff-layout.ts", lineNumber: 16 });
})();
export {
  StaffLayout
};
//# sourceMappingURL=chunk-KBRNWYXZ.js.map
