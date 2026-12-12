import {
  OrderTicket
} from "./chunk-67WPQG2G.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/pages/kitchen/kitchen.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.id;
function Kitchen_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 30)(1, "span", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r1.qty);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r1.name, " ");
  }
}
function Kitchen_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 5);
    \u0275\u0275repeaterCreate(1, Kitchen_Conditional_7_For_2_Template, 4, 2, "li", 30, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.prep());
  }
}
function Kitchen_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Nothing waiting. New orders from guests appear here with a sound.");
    \u0275\u0275elementEnd();
  }
}
function Kitchen_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 32)(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 34);
    \u0275\u0275listener("click", function Kitchen_Conditional_16_For_2_Template_button_click_3_listener() {
      const d_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleStock(d_r4.id, !d_r4.available));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r4.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(d_r4.available ? "bg-leaf text-white" : "bg-chili-500 text-white");
    \u0275\u0275attribute("aria-checked", d_r4.available);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r4.available ? "Available" : "Unavailable");
  }
}
function Kitchen_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 12);
    \u0275\u0275repeaterCreate(1, Kitchen_Conditional_16_For_2_Template, 5, 5, "li", 32, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.menu.dishes());
  }
}
function Kitchen_For_32_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35)(1, "span", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 38);
    \u0275\u0275element(4, "i", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r5.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r5.sub);
  }
}
function Kitchen_For_32_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 36);
  }
  if (rf & 2) {
    const o_r6 = ctx.$implicit;
    \u0275\u0275property("order", o_r6);
  }
}
function Kitchen_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Kitchen_For_32_Conditional_0_Template, 6, 2, "p", 35);
    \u0275\u0275repeaterCreate(1, Kitchen_For_32_For_2_Template, 1, 1, "app-order-ticket", 36, _forTrack2);
  }
  if (rf & 2) {
    const g_r5 = ctx.$implicit;
    \u0275\u0275conditional(g_r5.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r5.orders);
  }
}
function Kitchen_ForEmpty_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "No orders waiting.");
    \u0275\u0275elementEnd();
  }
}
function Kitchen_For_41_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35)(1, "span", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 38);
    \u0275\u0275element(4, "i", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r7.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r7.sub);
  }
}
function Kitchen_For_41_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 36);
  }
  if (rf & 2) {
    const o_r8 = ctx.$implicit;
    \u0275\u0275property("order", o_r8);
  }
}
function Kitchen_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Kitchen_For_41_Conditional_0_Template, 6, 2, "p", 35);
    \u0275\u0275repeaterCreate(1, Kitchen_For_41_For_2_Template, 1, 1, "app-order-ticket", 36, _forTrack2);
  }
  if (rf & 2) {
    const g_r7 = ctx.$implicit;
    \u0275\u0275conditional(g_r7.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r7.orders);
  }
}
function Kitchen_ForEmpty_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "Tap Start cooking on an order.");
    \u0275\u0275elementEnd();
  }
}
function Kitchen_For_50_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35)(1, "span", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 38);
    \u0275\u0275element(4, "i", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r9.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r9.sub);
  }
}
function Kitchen_For_50_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 36);
  }
  if (rf & 2) {
    const o_r10 = ctx.$implicit;
    \u0275\u0275property("order", o_r10);
  }
}
function Kitchen_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Kitchen_For_50_Conditional_0_Template, 6, 2, "p", 35);
    \u0275\u0275repeaterCreate(1, Kitchen_For_50_For_2_Template, 1, 1, "app-order-ticket", 36, _forTrack2);
  }
  if (rf & 2) {
    const g_r9 = ctx.$implicit;
    \u0275\u0275conditional(g_r9.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r9.orders);
  }
}
function Kitchen_ForEmpty_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1, "Served orders that are not paid yet stay here.");
    \u0275\u0275elementEnd();
  }
}
var Kitchen = class _Kitchen {
  orders = inject(OrderService);
  menu = inject(MenuService);
  notify = inject(NotificationService);
  showStock = signal(false, ...ngDevMode ? [{ debugName: "showStock" }] : (
    /* istanbul ignore next */
    []
  ));
  unavailableCount = computed(() => this.menu.dishes().filter((d) => !d.available).length, ...ngDevMode ? [{ debugName: "unavailableCount" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Dish khatam ho gayi? Ek tap me "Currently unavailable" — guests ke menu me turant dikhega, order nahi hoga */
  async toggleStock(id, available) {
    try {
      await this.menu.setAvailable(id, available);
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  /** Total quantity of each dish still to cook, so the chef can batch. */
  prep = computed(() => {
    const m = /* @__PURE__ */ new Map();
    for (const o of [...this.orders.newOrders(), ...this.orders.cooking()]) {
      for (const l of o.lines) {
        const k = `${l.id}|${l.p}`;
        const p = m.get(k);
        m.set(k, { name: `${l.name} \xB7 ${l.portion}`, veg: l.veg, qty: (p?.qty ?? 0) + l.qty });
      }
    }
    return [...m.values()].sort((a, b) => b.qty - a.qty);
  }, ...ngDevMode ? [{ debugName: "prep" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function Kitchen_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Kitchen)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Kitchen, selectors: [["app-kitchen"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 52, vars: 18, consts: [[1, "flex-1", "bg-forest-950", "pb-16", "text-white"], [1, "mx-auto", "w-full", "max-w-[1600px]", "px-4", "pt-5", "sm:px-6"], [1, "sr-only"], ["aria-labelledby", "prep-title", 1, "rounded-3xl", "bg-white/5", "p-4", "ring-1", "ring-white/10"], ["id", "prep-title", 1, "font-display", "text-lg", "font-extrabold"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], [1, "mt-1", "text-sm", "text-white/65"], ["aria-labelledby", "stock-title", 1, "mt-3", "rounded-3xl", "bg-white/5", "p-4", "ring-1", "ring-white/10"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "gap-3", "text-left", 3, "click"], ["id", "stock-title", 1, "font-display", "text-lg", "font-extrabold"], [1, "ml-1", "text-sm", "font-semibold", "text-white/60"], [1, "fa-solid"], [1, "mt-3", "grid", "gap-2", "sm:grid-cols-2", "lg:grid-cols-3"], ["role", "group", "aria-label", "How to arrange orders", 1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "text-sm"], [1, "font-semibold", "text-white/70"], ["type", "button", 1, "h-9", "rounded-full", "px-4", "font-bold", "transition", 3, "click"], [1, "mt-4", "grid", "items-start", "gap-5", "md:grid-cols-2", "xl:grid-cols-3"], ["aria-labelledby", "k-new"], ["id", "k-new", 1, "mb-3", "flex", "items-center", "gap-3", "font-display", "text-xl", "font-extrabold"], [1, "grid", "h-8", "min-w-8", "place-items-center", "rounded-full", "bg-marigold-400", "px-2", "text-sm", "text-forest-950"], [1, "space-y-4"], [1, "rounded-3xl", "border", "border-dashed", "border-white/20", "px-4", "py-12", "text-center", "text-white/60"], ["aria-labelledby", "k-cooking"], ["id", "k-cooking", 1, "mb-3", "flex", "items-center", "gap-3", "font-display", "text-xl", "font-extrabold"], [1, "grid", "h-8", "min-w-8", "place-items-center", "rounded-full", "bg-white/15", "px-2", "text-sm"], ["aria-labelledby", "k-ready", 1, "md:col-span-2", "xl:col-span-1"], ["id", "k-ready", 1, "mb-3", "flex", "items-center", "gap-3", "font-display", "text-xl", "font-extrabold"], [1, "grid", "h-8", "min-w-8", "place-items-center", "rounded-full", "bg-leaf", "px-2", "text-sm"], [1, "grid", "gap-4", "md:grid-cols-2", "xl:grid-cols-1"], [1, "rounded-3xl", "border", "border-dashed", "border-white/20", "px-4", "py-12", "text-center", "text-white/60", "md:col-span-2", "xl:col-span-1"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "bg-white/10", "py-1.5", "pl-1.5", "pr-4", "text-sm", "font-semibold"], [1, "grid", "h-8", "min-w-8", "place-items-center", "rounded-full", "bg-marigold-400", "px-2", "font-display", "font-extrabold", "text-forest-950"], [1, "flex", "items-center", "justify-between", "gap-3", "rounded-2xl", "bg-white/10", "px-3", "py-2", "text-sm"], [1, "min-w-0", "truncate", "font-semibold"], ["type", "button", "role", "switch", 1, "shrink-0", "rounded-full", "px-3", "py-1.5", "text-xs", "font-bold", 3, "click"], [1, "col-span-full", "flex", "items-center", "gap-2", "px-1", "pt-1", "text-sm", "font-bold"], ["mode", "kitchen", 3, "order"], [1, "rounded-full", "bg-forest-800", "px-3", "py-1", "text-white"], [1, "opacity-80"], [1, "fa-solid", "fa-user", "mr-1", "text-xs"]], template: function Kitchen_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "Kitchen");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "section", 3)(5, "h2", 4);
      \u0275\u0275text(6, "To cook now");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, Kitchen_Conditional_7_Template, 3, 0, "ul", 5)(8, Kitchen_Conditional_8_Template, 2, 0, "p", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "section", 7)(10, "button", 8);
      \u0275\u0275listener("click", function Kitchen_Template_button_click_10_listener() {
        return ctx.showStock.set(!ctx.showStock());
      });
      \u0275\u0275elementStart(11, "h2", 9);
      \u0275\u0275text(12, "Dish availability ");
      \u0275\u0275elementStart(13, "span", 10);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(15, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(16, Kitchen_Conditional_16_Template, 3, 0, "ul", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 13)(18, "span", 14);
      \u0275\u0275text(19, "Arrange");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "button", 15);
      \u0275\u0275listener("click", function Kitchen_Template_button_click_20_listener() {
        return ctx.orders.grouped.set(true);
      });
      \u0275\u0275text(21, "By table and customer");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 15);
      \u0275\u0275listener("click", function Kitchen_Template_button_click_22_listener() {
        return ctx.orders.grouped.set(false);
      });
      \u0275\u0275text(23, "By time");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 16)(25, "section", 17)(26, "h2", 18);
      \u0275\u0275text(27, " To cook ");
      \u0275\u0275elementStart(28, "span", 19);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 20);
      \u0275\u0275repeaterCreate(31, Kitchen_For_32_Template, 3, 1, null, null, _forTrack0, false, Kitchen_ForEmpty_33_Template, 2, 0, "p", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "section", 22)(35, "h2", 23);
      \u0275\u0275text(36, " Preparing ");
      \u0275\u0275elementStart(37, "span", 24);
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 20);
      \u0275\u0275repeaterCreate(40, Kitchen_For_41_Template, 3, 1, null, null, _forTrack0, false, Kitchen_ForEmpty_42_Template, 2, 0, "p", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "section", 25)(44, "h2", 26);
      \u0275\u0275text(45, " Served ");
      \u0275\u0275elementStart(46, "span", 27);
      \u0275\u0275text(47);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 28);
      \u0275\u0275repeaterCreate(49, Kitchen_For_50_Template, 3, 1, null, null, _forTrack0, false, Kitchen_ForEmpty_51_Template, 2, 0, "p", 29);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.prep().length ? 7 : 8);
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-expanded", ctx.showStock());
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.unavailableCount(), " unavailable");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.showStock() ? "fa-chevron-up" : "fa-chevron-down");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showStock() ? 16 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.orders.grouped() ? "bg-marigold-400 text-forest-950" : "bg-white/10 text-white");
      \u0275\u0275attribute("aria-pressed", ctx.orders.grouped());
      \u0275\u0275advance(2);
      \u0275\u0275classMap(!ctx.orders.grouped() ? "bg-marigold-400 text-forest-950" : "bg-white/10 text-white");
      \u0275\u0275attribute("aria-pressed", !ctx.orders.grouped());
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.orders.newOrders().length);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.orders.groups(ctx.orders.newOrders()));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.orders.cooking().length);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.orders.groups(ctx.orders.cooking()));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.orders.served().length);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.orders.groups(ctx.orders.served()));
    }
  }, dependencies: [OrderTicket], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Kitchen, [{
    type: Component,
    args: [{ selector: "app-kitchen", imports: [OrderTicket], host: { class: "flex flex-1 flex-col" }, template: `<main class="flex-1 bg-forest-950 pb-16 text-white">
  <div class="mx-auto w-full max-w-[1600px] px-4 pt-5 sm:px-6">
    <h1 class="sr-only">Kitchen</h1>

    <section aria-labelledby="prep-title" class="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
      <h2 id="prep-title" class="font-display text-lg font-extrabold">To cook now</h2>
      @if (prep().length) {
        <ul class="mt-3 flex flex-wrap gap-2">
          @for (p of prep(); track p.name) {
            <li class="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold">
              <span class="grid h-8 min-w-8 place-items-center rounded-full bg-marigold-400 px-2 font-display font-extrabold text-forest-950">{{ p.qty }}</span>
              {{ p.name }}
            </li>
          }
        </ul>
      } @else {
        <p class="mt-1 text-sm text-white/65">Nothing waiting. New orders from guests appear here with a sound.</p>
      }
    </section>

    <section class="mt-3 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10" aria-labelledby="stock-title">
      <button type="button" (click)="showStock.set(!showStock())" class="flex w-full items-center justify-between gap-3 text-left" [attr.aria-expanded]="showStock()">
        <h2 id="stock-title" class="font-display text-lg font-extrabold">Dish availability <span class="ml-1 text-sm font-semibold text-white/60">{{ unavailableCount() }} unavailable</span></h2>
        <i class="fa-solid" [class]="showStock() ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
      </button>
      @if (showStock()) {
        <ul class="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          @for (d of menu.dishes(); track d.id) {
            <li class="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-3 py-2 text-sm">
              <span class="min-w-0 truncate font-semibold">{{ d.name }}</span>
              <button type="button" role="switch" [attr.aria-checked]="d.available" (click)="toggleStock(d.id, !d.available)" class="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold" [class]="d.available ? 'bg-leaf text-white' : 'bg-chili-500 text-white'">{{ d.available ? 'Available' : 'Unavailable' }}</button>
            </li>
          }
        </ul>
      }
    </section>

  <div class="mt-3 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="How to arrange orders">
    <span class="font-semibold text-white/70">Arrange</span>
    <button type="button" (click)="orders.grouped.set(true)" [attr.aria-pressed]="orders.grouped()" class="h-9 rounded-full px-4 font-bold transition" [class]="orders.grouped() ? 'bg-marigold-400 text-forest-950' : 'bg-white/10 text-white'">By table and customer</button>
    <button type="button" (click)="orders.grouped.set(false)" [attr.aria-pressed]="!orders.grouped()" class="h-9 rounded-full px-4 font-bold transition" [class]="!orders.grouped() ? 'bg-marigold-400 text-forest-950' : 'bg-white/10 text-white'">By time</button>
  </div>
    <div class="mt-4 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
      <section aria-labelledby="k-new">
        <h2 id="k-new" class="mb-3 flex items-center gap-3 font-display text-xl font-extrabold">
          To cook <span class="grid h-8 min-w-8 place-items-center rounded-full bg-marigold-400 px-2 text-sm text-forest-950">{{ orders.newOrders().length }}</span>
        </h2>
        <div class="space-y-4">
          @for (g of orders.groups(orders.newOrders()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="kitchen" /> }
        }
          @empty { <p class="rounded-3xl border border-dashed border-white/20 px-4 py-12 text-center text-white/60">No orders waiting.</p> }
        </div>
      </section>

      <section aria-labelledby="k-cooking">
        <h2 id="k-cooking" class="mb-3 flex items-center gap-3 font-display text-xl font-extrabold">
          Preparing <span class="grid h-8 min-w-8 place-items-center rounded-full bg-white/15 px-2 text-sm">{{ orders.cooking().length }}</span>
        </h2>
        <div class="space-y-4">
          @for (g of orders.groups(orders.cooking()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="kitchen" /> }
        }
          @empty { <p class="rounded-3xl border border-dashed border-white/20 px-4 py-12 text-center text-white/60">Tap Start cooking on an order.</p> }
        </div>
      </section>

      <section aria-labelledby="k-ready" class="md:col-span-2 xl:col-span-1">
        <h2 id="k-ready" class="mb-3 flex items-center gap-3 font-display text-xl font-extrabold">
          Served <span class="grid h-8 min-w-8 place-items-center rounded-full bg-leaf px-2 text-sm">{{ orders.served().length }}</span>
        </h2>
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          @for (g of orders.groups(orders.served()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="kitchen" /> }
        }
          @empty { <p class="rounded-3xl border border-dashed border-white/20 px-4 py-12 text-center text-white/60 md:col-span-2 xl:col-span-1">Served orders that are not paid yet stay here.</p> }
        </div>
      </section>
    </div>
  </div>
</main>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Kitchen, { className: "Kitchen", filePath: "src/app/features/staff/pages/kitchen/kitchen.ts", lineNumber: 13 });
})();
export {
  Kitchen
};
//# sourceMappingURL=chunk-K6DWRLEM.js.map
