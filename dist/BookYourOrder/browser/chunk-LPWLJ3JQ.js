import {
  CartService
} from "./chunk-RISJK3LQ.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  ChangeDetectionStrategy,
  Component,
  CurrencyPipe,
  DestroyRef,
  Input,
  Observable,
  assertInInjectionContext,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind4,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5QXLLTL3.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
/**
 * @license Angular v21.2.25
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    ngDevMode && assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((subscriber) => {
    if (destroyRef.destroyed) {
      subscriber.next();
      return;
    }
    const unregisterFn = destroyRef.onDestroy(subscriber.next.bind(subscriber));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}

// src/app/features/customer/components/dish-card/dish-card.ts
var _forTrack0 = ($index, $item) => $item.id;
function DishCard_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 3);
    \u0275\u0275text(1, "Bestseller");
    \u0275\u0275domElementEnd();
  }
}
function DishCard_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 4);
    \u0275\u0275text(1, "Currently unavailable");
    \u0275\u0275domElementEnd();
  }
}
function DishCard_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "i", 24);
  }
}
function DishCard_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 9);
    \u0275\u0275repeaterCreate(1, DishCard_Conditional_9_For_2_Template, 1, 0, "i", 24, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", "Spice level " + ctx_r0.dish().spicy);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.flames());
  }
}
function DishCard_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "i", 25);
    \u0275\u0275text(1);
    \u0275\u0275domElementStart(2, "span", 26);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.dish().rating, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("hidden", ctx_r0.compact());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r0.dish().votes, ")");
  }
}
function DishCard_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 14);
    \u0275\u0275text(1, "New");
    \u0275\u0275domElementEnd();
  }
}
function DishCard_Conditional_21_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 28);
    \u0275\u0275domListener("click", function DishCard_Conditional_21_For_2_Template_button_click_0_listener() {
      const p_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.choose(p_r3.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementStart(2, "span", 29);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(p_r3.id === ctx_r0.portion().id ? "border-forest-900 bg-forest-900 text-white" : "border-line bg-white text-ink hover:border-forest-700");
    \u0275\u0275attribute("aria-checked", p_r3.id === ctx_r0.portion().id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", p_r3.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(4, 5, p_r3.price, "INR", "symbol-narrow", "1.0-0"));
  }
}
function DishCard_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 17);
    \u0275\u0275repeaterCreate(1, DishCard_Conditional_21_For_2_Template, 5, 10, "button", 27, _forTrack0);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r0.dish().name + " size");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.dish().portions);
  }
}
function DishCard_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 20);
    \u0275\u0275text(1, "Currently unavailable");
    \u0275\u0275domElementEnd();
  }
}
function DishCard_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 30);
    \u0275\u0275domListener("click", function DishCard_Conditional_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cart.add(ctx_r0.dish().id, ctx_r0.portion().id));
    });
    \u0275\u0275domElement(1, "i", 31);
    \u0275\u0275text(2, " Add ");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", "Add " + ctx_r0.dish().name + " to your order");
  }
}
function DishCard_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 22)(1, "button", 32);
    \u0275\u0275domListener("click", function DishCard_Conditional_28_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cart.dec(ctx_r0.dish().id, ctx_r0.portion().id));
    });
    \u0275\u0275domElement(2, "i", 33);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "button", 32);
    \u0275\u0275domListener("click", function DishCard_Conditional_28_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cart.inc(ctx_r0.dish().id, ctx_r0.portion().id));
    });
    \u0275\u0275domElement(6, "i", 31);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r0.dish().name + " quantity");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Remove one " + ctx_r0.dish().name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.qty());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Add one more " + ctx_r0.dish().name);
  }
}
function DishCard_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.inCart(), " in your order");
  }
}
var DishCard = class _DishCard {
  dish = input.required(...ngDevMode ? [{ debugName: "dish" }] : (
    /* istanbul ignore next */
    []
  ));
  /** "auto" is a row on phones and a tile from 640px; "tile" is always a tile (used in the horizontal strip). */
  layout = input("auto", ...ngDevMode ? [{ debugName: "layout" }] : (
    /* istanbul ignore next */
    []
  ));
  cart = inject(CartService);
  menu = inject(MenuService);
  picked = signal(null, ...ngDevMode ? [{ debugName: "picked" }] : (
    /* istanbul ignore next */
    []
  ));
  compact = computed(() => this.layout() === "compact", ...ngDevMode ? [{ debugName: "compact" }] : (
    /* istanbul ignore next */
    []
  ));
  box = computed(() => ({ auto: "flex-row sm:flex-col", tile: "flex-col", row: "flex-row", compact: "flex-col" })[this.layout()], ...ngDevMode ? [{ debugName: "box" }] : (
    /* istanbul ignore next */
    []
  ));
  pic = computed(() => ({
    auto: "order-2 m-3 h-[7.5rem] w-[7.5rem] rounded-2xl sm:order-none sm:m-0 sm:aspect-square sm:h-auto sm:w-full sm:rounded-none",
    tile: "aspect-square w-full",
    row: "order-2 m-3 h-28 w-28 rounded-2xl sm:h-36 sm:w-36",
    compact: "aspect-square w-full"
  })[this.layout()], ...ngDevMode ? [{ debugName: "pic" }] : (
    /* istanbul ignore next */
    []
  ));
  body = computed(() => ({ auto: "p-4 pr-1 sm:pr-4", tile: "p-4", row: "p-4 pr-1", compact: "p-3" })[this.layout()], ...ngDevMode ? [{ debugName: "body" }] : (
    /* istanbul ignore next */
    []
  ));
  image = computed(() => this.menu.imageOf(this.dish()), ...ngDevMode ? [{ debugName: "image" }] : (
    /* istanbul ignore next */
    []
  ));
  tint = computed(() => this.menu.category(this.dish().category)?.tint ?? "#fff", ...ngDevMode ? [{ debugName: "tint" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The size the guest has selected (defaults to the cheapest). */
  portion = computed(() => {
    const d = this.dish();
    return d.portions.find((p) => p.id === this.picked()) ?? d.portions.reduce((a, b) => b.price < a.price ? b : a);
  }, ...ngDevMode ? [{ debugName: "portion" }] : (
    /* istanbul ignore next */
    []
  ));
  multi = computed(() => this.dish().portions.length > 1, ...ngDevMode ? [{ debugName: "multi" }] : (
    /* istanbul ignore next */
    []
  ));
  choose(id) {
    this.picked.set(id);
  }
  flames = computed(() => Array.from({ length: this.dish().spicy }), ...ngDevMode ? [{ debugName: "flames" }] : (
    /* istanbul ignore next */
    []
  ));
  qty = computed(() => this.cart.qty(this.dish().id, this.portion().id), ...ngDevMode ? [{ debugName: "qty" }] : (
    /* istanbul ignore next */
    []
  ));
  inCart = computed(() => this.cart.qty(this.dish().id), ...ngDevMode ? [{ debugName: "inCart" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function DishCard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DishCard)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DishCard, selectors: [["app-dish-card"]], inputs: { dish: [1, "dish"], layout: [1, "layout"] }, decls: 30, vars: 45, consts: [[1, "group", "relative", "flex", "h-full", "overflow-hidden", "rounded-3xl", "border", "border-line", "bg-white", "transition", "duration-300", "hover:-translate-y-0.5", "hover:shadow-[0_20px_44px_-20px_rgba(12,53,48,.4)]"], [1, "relative", "shrink-0", "overflow-hidden"], ["width", "300", "height", "300", "loading", "lazy", 1, "h-full", "w-full", "object-contain", "p-1.5", "transition", "duration-500", "group-hover:rotate-6", "group-hover:scale-105", "sm:p-3", 3, "src", "alt"], [1, "absolute", "left-2", "top-2", "rounded-full", "bg-chili-500", "px-2.5", "py-1", "text-[11px]", "font-bold", "text-white", "shadow"], [1, "absolute", "inset-0", "grid", "place-items-center", "bg-white/55", "px-2", "text-center", "text-sm", "font-bold", "text-ink"], [1, "flex", "min-w-0", "flex-1", "flex-col"], [1, "flex", "items-center", "gap-2"], ["role", "img", 1, "grid", "h-4", "w-4", "shrink-0", "place-items-center", "rounded-[3px]", "border-2"], [1, "h-2", "w-2", "rounded-full"], ["role", "img", 1, "flex", "gap-0.5", "text-[11px]", "text-chili-500"], [1, "mt-1.5", "font-display", "font-bold", "leading-snug", "text-ink"], [1, "mt-1", "line-clamp-2", "leading-relaxed", "text-muted"], [1, "mt-2", "flex", "items-center", "gap-3", "text-xs", "text-muted"], [1, "inline-flex", "items-center", "gap-1", "font-semibold", "text-ink"], [1, "rounded-full", "bg-marigold-300/40", "px-2", "py-0.5", "text-[11px]", "font-bold", "text-forest-900"], [1, "inline-flex", "items-center", "gap-1"], [1, "fa-regular", "fa-clock"], ["role", "radiogroup", 1, "mt-3", "flex", "flex-wrap", "gap-1.5"], [1, "mt-auto", "flex", "justify-between", "gap-2"], [1, "font-display", "font-extrabold", "text-ink"], [1, "rounded-full", "bg-paper", "px-4", "py-2", "text-sm", "font-semibold", "text-muted"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "justify-center", "gap-2", "rounded-full", "border-2", "border-forest-900", "px-5", "text-sm", "font-bold", "text-forest-900", "transition", "hover:bg-forest-900", "hover:text-white", "active:scale-95"], ["role", "group", 1, "inline-flex", "h-10", "items-center", "justify-between", "rounded-full", "bg-marigold-400", "font-bold", "text-forest-950"], [1, "mt-1.5", "text-[11px]", "font-semibold", "text-forest-700"], [1, "fa-solid", "fa-fire"], [1, "fa-solid", "fa-star", "text-marigold-500"], [1, "font-normal", "text-muted"], ["type", "button", "role", "radio", 1, "rounded-full", "border", "px-3", "py-1", "text-xs", "font-bold", "transition", 3, "class"], ["type", "button", "role", "radio", 1, "rounded-full", "border", "px-3", "py-1", "text-xs", "font-bold", "transition", 3, "click"], [1, "font-semibold", "opacity-80"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "justify-center", "gap-2", "rounded-full", "border-2", "border-forest-900", "px-5", "text-sm", "font-bold", "text-forest-900", "transition", "hover:bg-forest-900", "hover:text-white", "active:scale-95", 3, "click"], [1, "fa-solid", "fa-plus", "text-xs"], ["type", "button", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "hover:bg-marigold-500/40", 3, "click"], [1, "fa-solid", "fa-minus", "text-xs"], ["aria-live", "polite", 1, "min-w-6", "text-center", "tabular-nums"]], template: function DishCard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "article", 0)(1, "div", 1);
      \u0275\u0275domElement(2, "img", 2);
      \u0275\u0275conditionalCreate(3, DishCard_Conditional_3_Template, 2, 0, "span", 3);
      \u0275\u0275conditionalCreate(4, DishCard_Conditional_4_Template, 2, 0, "span", 4);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "div", 5)(6, "div", 6)(7, "span", 7);
      \u0275\u0275domElement(8, "span", 8);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(9, DishCard_Conditional_9_Template, 3, 1, "span", 9);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(10, "h3", 10);
      \u0275\u0275text(11);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "p", 11);
      \u0275\u0275text(13);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "div", 12)(15, "span", 13);
      \u0275\u0275conditionalCreate(16, DishCard_Conditional_16_Template, 4, 4)(17, DishCard_Conditional_17_Template, 2, 0, "span", 14);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "span", 15);
      \u0275\u0275domElement(19, "i", 16);
      \u0275\u0275text(20);
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(21, DishCard_Conditional_21_Template, 3, 1, "div", 17);
      \u0275\u0275domElementStart(22, "div", 18)(23, "span", 19);
      \u0275\u0275text(24);
      \u0275\u0275pipe(25, "currency");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(26, DishCard_Conditional_26_Template, 2, 0, "span", 20)(27, DishCard_Conditional_27_Template, 3, 1, "button", 21)(28, DishCard_Conditional_28_Template, 7, 4, "div", 22);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(29, DishCard_Conditional_29_Template, 2, 1, "p", 23);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275classMap(ctx.box());
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.pic());
      \u0275\u0275styleProp("background", ctx.tint());
      \u0275\u0275advance();
      \u0275\u0275classProp("grayscale", !ctx.dish().available)("opacity-60", !ctx.dish().available);
      \u0275\u0275domProperty("src", ctx.image(), \u0275\u0275sanitizeUrl)("alt", ctx.dish().name);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dish().bestseller && ctx.dish().available ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.dish().available ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.body());
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.dish().veg ? "border-leaf" : "border-red-700");
      \u0275\u0275attribute("aria-label", ctx.dish().veg ? "Vegetarian" : "Non-vegetarian");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.dish().veg ? "bg-leaf" : "bg-red-700");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.flames().length ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.compact() ? "text-[0.95rem]" : "text-[1.08rem]");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.dish().name);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.compact() ? "hidden text-[12.5px] sm:block" : "text-[13.5px]");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.dish().desc);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.dish().votes > 0 ? 16 : 17);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("hidden", ctx.compact());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.dish().minutes, " min");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.multi() && ctx.dish().available ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.compact() ? "flex-col items-stretch pt-3 min-[420px]:flex-row min-[420px]:items-center" : "items-center pt-4");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.compact() ? "text-lg" : "text-xl");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(25, 40, ctx.portion().price, "INR", "symbol-narrow", "1.0-0"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.dish().available ? 26 : ctx.qty() === 0 ? 27 : 28);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.multi() && ctx.inCart() > ctx.qty() ? 29 : -1);
    }
  }, dependencies: [CurrencyPipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DishCard, [{
    type: Component,
    args: [{ selector: "app-dish-card", imports: [CurrencyPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `<article
  class="group relative flex h-full overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-20px_rgba(12,53,48,.4)]"
  [class]="box()"
>
  <div
    class="relative shrink-0 overflow-hidden"
    [style.background]="tint()"
    [class]="pic()"
  >
    <img
      [src]="image()"
      [alt]="dish().name"
      width="300"
      height="300"
      loading="lazy"
      class="h-full w-full object-contain p-1.5 transition duration-500 group-hover:rotate-6 group-hover:scale-105 sm:p-3"
      [class.grayscale]="!dish().available"
      [class.opacity-60]="!dish().available"
    />
    @if (dish().bestseller && dish().available) {
      <span class="absolute left-2 top-2 rounded-full bg-chili-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">Bestseller</span>
    }
    @if (!dish().available) {
      <span class="absolute inset-0 grid place-items-center bg-white/55 px-2 text-center text-sm font-bold text-ink">Currently unavailable</span>
    }
  </div>

  <div class="flex min-w-0 flex-1 flex-col" [class]="body()">
    <div class="flex items-center gap-2">
      <span
        class="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border-2"
        [class]="dish().veg ? 'border-leaf' : 'border-red-700'"
        [attr.aria-label]="dish().veg ? 'Vegetarian' : 'Non-vegetarian'"
        role="img"
      >
        <span class="h-2 w-2 rounded-full" [class]="dish().veg ? 'bg-leaf' : 'bg-red-700'"></span>
      </span>
      @if (flames().length) {
        <span class="flex gap-0.5 text-[11px] text-chili-500" [attr.aria-label]="'Spice level ' + dish().spicy" role="img">
          @for (f of flames(); track $index) { <i class="fa-solid fa-fire"></i> }
        </span>
      }
    </div>

    <h3 class="mt-1.5 font-display font-bold leading-snug text-ink" [class]="compact() ? 'text-[0.95rem]' : 'text-[1.08rem]'">{{ dish().name }}</h3>
    <p class="mt-1 line-clamp-2 leading-relaxed text-muted" [class]="compact() ? 'hidden text-[12.5px] sm:block' : 'text-[13.5px]'">{{ dish().desc }}</p>

    <div class="mt-2 flex items-center gap-3 text-xs text-muted">
      <span class="inline-flex items-center gap-1 font-semibold text-ink">
        @if (dish().votes > 0) {
          <i class="fa-solid fa-star text-marigold-500"></i>{{ dish().rating }}
          <span class="font-normal text-muted" [class.hidden]="compact()">({{ dish().votes }})</span>
        } @else {
          <span class="rounded-full bg-marigold-300/40 px-2 py-0.5 text-[11px] font-bold text-forest-900">New</span>
        }
      </span>
      <span class="inline-flex items-center gap-1" [class.hidden]="compact()"><i class="fa-regular fa-clock"></i>{{ dish().minutes }} min</span>
    </div>

    @if (multi() && dish().available) {
      <div class="mt-3 flex flex-wrap gap-1.5" role="radiogroup" [attr.aria-label]="dish().name + ' size'">
        @for (p of dish().portions; track p.id) {
          <button
            type="button" role="radio" (click)="choose(p.id)" [attr.aria-checked]="p.id === portion().id"
            class="rounded-full border px-3 py-1 text-xs font-bold transition"
            [class]="p.id === portion().id ? 'border-forest-900 bg-forest-900 text-white' : 'border-line bg-white text-ink hover:border-forest-700'"
          >{{ p.label }} <span class="font-semibold opacity-80">{{ p.price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span></button>
        }
      </div>
    }

    <div class="mt-auto flex justify-between gap-2" [class]="compact() ? 'flex-col items-stretch pt-3 min-[420px]:flex-row min-[420px]:items-center' : 'items-center pt-4'">
      <span class="font-display font-extrabold text-ink" [class]="compact() ? 'text-lg' : 'text-xl'">{{ portion().price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>

      @if (!dish().available) {
        <span class="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-muted">Currently unavailable</span>
      } @else if (qty() === 0) {
        <button
          type="button"
          (click)="cart.add(dish().id, portion().id)"
          class="inline-flex h-10 items-center justify-center gap-2 rounded-full border-2 border-forest-900 px-5 text-sm font-bold text-forest-900 transition hover:bg-forest-900 hover:text-white active:scale-95"
          [attr.aria-label]="'Add ' + dish().name + ' to your order'"
        >
          <i class="fa-solid fa-plus text-xs"></i> Add
        </button>
      } @else {
        <div class="inline-flex h-10 items-center justify-between rounded-full bg-marigold-400 font-bold text-forest-950" role="group" [attr.aria-label]="dish().name + ' quantity'">
          <button type="button" (click)="cart.dec(dish().id, portion().id)" class="grid h-10 w-10 place-items-center rounded-full hover:bg-marigold-500/40" [attr.aria-label]="'Remove one ' + dish().name">
            <i class="fa-solid fa-minus text-xs"></i>
          </button>
          <span class="min-w-6 text-center tabular-nums" aria-live="polite">{{ qty() }}</span>
          <button type="button" (click)="cart.inc(dish().id, portion().id)" class="grid h-10 w-10 place-items-center rounded-full hover:bg-marigold-500/40" [attr.aria-label]="'Add one more ' + dish().name">
            <i class="fa-solid fa-plus text-xs"></i>
          </button>
        </div>
      }
    </div>
    @if (multi() && inCart() > qty()) {
      <p class="mt-1.5 text-[11px] font-semibold text-forest-700">{{ inCart() }} in your order</p>
    }
  </div>
</article>
` }]
  }], null, { dish: [{ type: Input, args: [{ isSignal: true, alias: "dish", required: true }] }], layout: [{ type: Input, args: [{ isSignal: true, alias: "layout", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DishCard, { className: "DishCard", filePath: "src/app/features/customer/components/dish-card/dish-card.ts", lineNumber: 13 });
})();

export {
  takeUntilDestroyed,
  DishCard
};
//# sourceMappingURL=chunk-LPWLJ3JQ.js.map
