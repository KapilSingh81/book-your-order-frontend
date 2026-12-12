import {
  DishCard,
  takeUntilDestroyed
} from "./chunk-LPWLJ3JQ.js";
import {
  CartService
} from "./chunk-RISJK3LQ.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  ActivatedRoute,
  Component,
  ElementRef,
  HostListener,
  afterNextRender,
  computed,
  effect,
  inject,
  loadJson,
  saveJson,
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
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-5QXLLTL3.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// src/app/features/customer/pages/menu/menu.ts
var _forTrack0 = ($index, $item) => $item.id;
function Menu_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function Menu_For_26_Template_button_click_0_listener() {
      const c_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.jump(c_r2.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.active() === c_r2.id ? "bg-forest-900 text-white" : "bg-paper text-ink hover:bg-line");
    \u0275\u0275property("id", "chip-" + c_r2.id);
    \u0275\u0275attribute("aria-current", ctx_r2.active() === c_r2.id ? "true" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.name);
  }
}
function Menu_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 24);
    \u0275\u0275listener("click", function Menu_Conditional_28_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clear());
    });
    \u0275\u0275text(3, "Clear filters");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.total(), " ", ctx_r2.total() === 1 ? "dish" : "dishes", " found ");
  }
}
function Menu_For_30_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-dish-card", 29);
  }
  if (rf & 2) {
    const d_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dish", d_r6)("layout", ctx_r2.size() === "half" ? "compact" : "auto");
  }
}
function Menu_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 21)(1, "div", 25)(2, "h2", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 28);
    \u0275\u0275repeaterCreate(7, Menu_For_30_For_8_Template, 1, 2, "app-dish-card", 29, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("id", "cat-" + s_r7.id);
    \u0275\u0275attribute("aria-labelledby", "h-" + s_r7.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", "h-" + s_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", s_r7.dishes.length, " ", s_r7.dishes.length === 1 ? "dish" : "dishes", ". ", s_r7.blurb);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.gridClass());
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r7.dishes);
  }
}
function Menu_ForEmpty_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div");
    \u0275\u0275element(2, "img", 30);
    \u0275\u0275elementStart(3, "h2", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 32);
    \u0275\u0275text(6, "Check the spelling, or clear the filters to see the whole menu.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 33);
    \u0275\u0275listener("click", function Menu_ForEmpty_31_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clear());
    });
    \u0275\u0275text(8, "Show all dishes");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1('Nothing matches "', ctx_r2.q(), '"');
  }
}
var Menu = class _Menu {
  cart = inject(CartService);
  menu = inject(MenuService);
  route = inject(ActivatedRoute);
  host = inject(ElementRef);
  q = signal("", ...ngDevMode ? [{ debugName: "q" }] : (
    /* istanbul ignore next */
    []
  ));
  veg = signal(false, ...ngDevMode ? [{ debugName: "veg" }] : (
    /* istanbul ignore next */
    []
  ));
  active = signal("", ...ngDevMode ? [{ debugName: "active" }] : (
    /* istanbul ignore next */
    []
  ));
  categories = computed(() => this.sections().map((s) => ({ id: s.id, name: s.name })), ...ngDevMode ? [{ debugName: "categories" }] : (
    /* istanbul ignore next */
    []
  ));
  /** half = compact cards, two per row on phones. full = wide cards, one per row on phones. */
  size = signal(loadJson("byo-menu-size", "full"), ...ngDevMode ? [{ debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  gridClass = computed(() => this.size() === "half" ? "grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", ...ngDevMode ? [{ debugName: "gridClass" }] : (
    /* istanbul ignore next */
    []
  ));
  setSize(v) {
    this.size.set(v);
    saveJson("byo-menu-size", v);
  }
  sections = computed(() => {
    const term = this.q().trim().toLowerCase();
    return this.menu.categories().map((c) => __spreadProps(__spreadValues({}, c), {
      dishes: this.menu.dishes().filter((d) => d.category === c.id && (!this.veg() || d.veg) && (!term || d.name.toLowerCase().includes(term) || d.desc.toLowerCase().includes(term)))
    })).filter((s) => s.dishes.length > 0);
  }, ...ngDevMode ? [{ debugName: "sections" }] : (
    /* istanbul ignore next */
    []
  ));
  total = computed(() => this.sections().reduce((n, s) => n + s.dishes.length, 0), ...ngDevMode ? [{ debugName: "total" }] : (
    /* istanbul ignore next */
    []
  ));
  filtered = computed(() => this.q().trim() !== "" || this.veg(), ...ngDevMode ? [{ debugName: "filtered" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      const q = p.get("q");
      if (q !== null)
        this.q.set(q);
      const cat = p.get("cat");
      if (cat && this.menu.categories().some((c) => c.id === cat))
        setTimeout(() => this.jump(cat, false), 120);
    });
    effect(() => {
      const id = this.active();
      this.host.nativeElement.querySelector(`#chip-${id}`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });
    afterNextRender(() => this.onScroll());
  }
  clear() {
    this.q.set("");
    this.veg.set(false);
  }
  jump(id, smooth = true) {
    this.active.set(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }
  onScroll() {
    let current = this.sections()[0]?.id;
    for (const s of this.sections()) {
      const el = document.getElementById(`cat-${s.id}`);
      if (el && el.getBoundingClientRect().top <= 150)
        current = s.id;
    }
    if (current && current !== this.active())
      this.active.set(current);
  }
  static \u0275fac = function Menu_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Menu)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Menu, selectors: [["app-menu"]], hostBindings: function Menu_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function Menu_scroll_HostBindingHandler() {
        return ctx.onScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 32, vars: 17, consts: [[1, "bg-forest-900", "text-white"], [1, "mx-auto", "max-w-7xl", "px-5", "pb-8", "pt-8", "sm:px-8", "sm:pt-10"], [1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1.5", "text-white/70"], [1, "mt-6", "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center"], [1, "relative", "block", "flex-1", "sm:max-w-xl"], [1, "sr-only"], [1, "fa-solid", "fa-magnifying-glass", "pointer-events-none", "absolute", "left-5", "top-1/2", "-translate-y-1/2", "text-forest-700"], ["type", "search", "placeholder", "Search for butter chicken, naan, lassi", "autocomplete", "off", 1, "h-14", "w-full", "rounded-2xl", "border-0", "bg-white", "pl-12", "pr-4", "text-base", "text-ink", "shadow-lg", "outline-none", "placeholder:text-muted/70", "focus:ring-4", "focus:ring-marigold-400/60", 3, "input", "value"], ["type", "button", "role", "switch", 1, "inline-flex", "h-14", "items-center", "gap-3", "self-start", "rounded-2xl", "px-5", "font-semibold", "ring-1", "transition", 3, "click"], [1, "relative", "h-6", "w-11", "rounded-full", "transition"], [1, "absolute", "top-0.5", "h-5", "w-5", "rounded-full", "bg-white", "shadow", "transition-all"], ["role", "group", "aria-label", "Card size", 1, "inline-flex", "h-14", "items-center", "gap-1", "self-start", "rounded-2xl", "bg-white/10", "p-1.5", "ring-1", "ring-white/25"], ["type", "button", 1, "inline-flex", "h-11", "items-center", "gap-2", "rounded-xl", "px-4", "text-sm", "font-semibold", "transition", 3, "click"], [1, "fa-solid", "fa-table-cells-large"], [1, "fa-solid", "fa-table-list"], [1, "sticky", "top-[calc(3.5rem+env(safe-area-inset-top))]", "z-30", "md:top-16", "border-b", "border-line", "bg-white/95", "backdrop-blur"], ["aria-label", "Menu categories", 1, "no-scrollbar", "mx-auto", "flex", "max-w-7xl", "gap-2", "overflow-x-auto", "px-5", "py-3", "sm:px-8"], ["type", "button", 1, "shrink-0", "rounded-full", "px-4", "py-2", "text-sm", "font-semibold", "transition", 3, "id", "class"], [1, "mx-auto", "max-w-7xl", "px-5", "pb-28", "pt-6", "sm:px-8"], ["aria-live", "polite", 1, "mb-2", "text-sm", "text-muted"], [1, "scroll-mt-36", "pt-8", 3, "id"], [1, "grid", "place-items-center", "py-20", "text-center"], ["type", "button", 1, "shrink-0", "rounded-full", "px-4", "py-2", "text-sm", "font-semibold", "transition", 3, "click", "id"], ["type", "button", 1, "ml-2", "font-semibold", "text-forest-700", "underline", "underline-offset-4", 3, "click"], [1, "flex", "flex-wrap", "items-baseline", "gap-x-3", "gap-y-1"], [1, "text-2xl", "font-extrabold", "sm:text-3xl", 3, "id"], [1, "text-sm", "text-muted"], [1, "mt-5", "grid"], [3, "dish", "layout"], ["src", "images/dishes/lime-soda.svg", "alt", "", 1, "mx-auto", "h-40", "w-40", "opacity-80"], [1, "mt-4", "text-2xl", "font-extrabold"], [1, "mt-1", "text-muted"], ["type", "button", 1, "mt-5", "inline-flex", "h-11", "items-center", "rounded-full", "bg-forest-900", "px-6", "text-sm", "font-bold", "text-white", "hover:bg-forest-800", 3, "click"]], template: function Menu_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "What would you like to eat?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4)(7, "label", 5)(8, "span", 6);
      \u0275\u0275text(9, "Search dishes");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "i", 7);
      \u0275\u0275elementStart(11, "input", 8);
      \u0275\u0275listener("input", function Menu_Template_input_input_11_listener($event) {
        return ctx.q.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "button", 9);
      \u0275\u0275listener("click", function Menu_Template_button_click_12_listener() {
        return ctx.veg.set(!ctx.veg());
      });
      \u0275\u0275elementStart(13, "span", 10);
      \u0275\u0275element(14, "span", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275text(15, " Veg only ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 12)(17, "button", 13);
      \u0275\u0275listener("click", function Menu_Template_button_click_17_listener() {
        return ctx.setSize("half");
      });
      \u0275\u0275element(18, "i", 14);
      \u0275\u0275text(19, " Half ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "button", 13);
      \u0275\u0275listener("click", function Menu_Template_button_click_20_listener() {
        return ctx.setSize("full");
      });
      \u0275\u0275element(21, "i", 15);
      \u0275\u0275text(22, " Full ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(23, "div", 16)(24, "nav", 17);
      \u0275\u0275repeaterCreate(25, Menu_For_26_Template, 2, 5, "button", 18, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 19);
      \u0275\u0275conditionalCreate(28, Menu_Conditional_28_Template, 4, 2, "p", 20);
      \u0275\u0275repeaterCreate(29, Menu_For_30_Template, 9, 9, "section", 21, _forTrack0, false, Menu_ForEmpty_31_Template, 9, 1, "div", 22);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.cart.table() ? "Table " + ctx.cart.table() + ". " : "", "Add dishes and send them to the counter when you are ready.");
      \u0275\u0275advance(6);
      \u0275\u0275property("value", ctx.q());
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.veg() ? "bg-white text-forest-950 ring-white" : "bg-white/10 text-white ring-white/25 hover:bg-white/15");
      \u0275\u0275attribute("aria-checked", ctx.veg());
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.veg() ? "bg-leaf" : "bg-white/30");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.veg() ? "left-[22px]" : "left-0.5");
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.size() === "half" ? "bg-white text-forest-950" : "text-white hover:bg-white/10");
      \u0275\u0275attribute("aria-pressed", ctx.size() === "half");
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.size() === "full" ? "bg-white text-forest-950" : "text-white hover:bg-white/10");
      \u0275\u0275attribute("aria-pressed", ctx.size() === "full");
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.sections());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.filtered() ? 28 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.sections());
    }
  }, dependencies: [DishCard], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Menu, [{
    type: Component,
    args: [{ selector: "app-menu", imports: [DishCard], template: `<section class="bg-forest-900 text-white">
  <div class="mx-auto max-w-7xl px-5 pb-8 pt-8 sm:px-8 sm:pt-10">
    <h1 class="text-3xl font-extrabold sm:text-4xl">What would you like to eat?</h1>
    <p class="mt-1.5 text-white/70">{{ cart.table() ? 'Table ' + cart.table() + '. ' : '' }}Add dishes and send them to the counter when you are ready.</p>

    <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <label class="relative block flex-1 sm:max-w-xl">
        <span class="sr-only">Search dishes</span>
        <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-forest-700"></i>
        <input
          type="search"
          [value]="q()"
          (input)="q.set($any($event.target).value)"
          placeholder="Search for butter chicken, naan, lassi"
          class="h-14 w-full rounded-2xl border-0 bg-white pl-12 pr-4 text-base text-ink shadow-lg outline-none placeholder:text-muted/70 focus:ring-4 focus:ring-marigold-400/60"
          autocomplete="off"
        />
      </label>
      <button
        type="button"
        role="switch"
        [attr.aria-checked]="veg()"
        (click)="veg.set(!veg())"
        class="inline-flex h-14 items-center gap-3 self-start rounded-2xl px-5 font-semibold ring-1 transition"
        [class]="veg() ? 'bg-white text-forest-950 ring-white' : 'bg-white/10 text-white ring-white/25 hover:bg-white/15'"
      >
        <span class="relative h-6 w-11 rounded-full transition" [class]="veg() ? 'bg-leaf' : 'bg-white/30'">
          <span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all" [class]="veg() ? 'left-[22px]' : 'left-0.5'"></span>
        </span>
        Veg only
      </button>

      <div class="inline-flex h-14 items-center gap-1 self-start rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/25" role="group" aria-label="Card size">
        <button type="button" (click)="setSize('half')" [attr.aria-pressed]="size() === 'half'" class="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition" [class]="size() === 'half' ? 'bg-white text-forest-950' : 'text-white hover:bg-white/10'">
          <i class="fa-solid fa-table-cells-large"></i> Half
        </button>
        <button type="button" (click)="setSize('full')" [attr.aria-pressed]="size() === 'full'" class="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition" [class]="size() === 'full' ? 'bg-white text-forest-950' : 'text-white hover:bg-white/10'">
          <i class="fa-solid fa-table-list"></i> Full
        </button>
      </div>
    </div>
  </div>
</section>

<div class="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 md:top-16 border-b border-line bg-white/95 backdrop-blur">
  <nav class="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8" aria-label="Menu categories">
    @for (c of sections(); track c.id) {
      <button
        type="button"
        [id]="'chip-' + c.id"
        (click)="jump(c.id)"
        class="shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition"
        [class]="active() === c.id ? 'bg-forest-900 text-white' : 'bg-paper text-ink hover:bg-line'"
        [attr.aria-current]="active() === c.id ? 'true' : null"
      >{{ c.name }}</button>
    }
  </nav>
</div>

<div class="mx-auto max-w-7xl px-5 pb-28 pt-6 sm:px-8">
  @if (filtered()) {
    <p class="mb-2 text-sm text-muted" aria-live="polite">
      {{ total() }} {{ total() === 1 ? 'dish' : 'dishes' }} found
      <button type="button" (click)="clear()" class="ml-2 font-semibold text-forest-700 underline underline-offset-4">Clear filters</button>
    </p>
  }

  @for (s of sections(); track s.id) {
    <section [id]="'cat-' + s.id" class="scroll-mt-36 pt-8" [attr.aria-labelledby]="'h-' + s.id">
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 [id]="'h-' + s.id" class="text-2xl font-extrabold sm:text-3xl">{{ s.name }}</h2>
        <span class="text-sm text-muted">{{ s.dishes.length }} {{ s.dishes.length === 1 ? 'dish' : 'dishes' }}. {{ s.blurb }}</span>
      </div>
      <div class="mt-5 grid" [class]="gridClass()">
        @for (d of s.dishes; track d.id) {
          <app-dish-card [dish]="d" [layout]="size() === 'half' ? 'compact' : 'auto'" />
        }
      </div>
    </section>
  } @empty {
    <div class="grid place-items-center py-20 text-center">
      <div>
        <img src="images/dishes/lime-soda.svg" alt="" class="mx-auto h-40 w-40 opacity-80" />
        <h2 class="mt-4 text-2xl font-extrabold">Nothing matches "{{ q() }}"</h2>
        <p class="mt-1 text-muted">Check the spelling, or clear the filters to see the whole menu.</p>
        <button type="button" (click)="clear()" class="mt-5 inline-flex h-11 items-center rounded-full bg-forest-900 px-6 text-sm font-bold text-white hover:bg-forest-800">Show all dishes</button>
      </div>
    </div>
  }
</div>
` }]
  }], () => [], { onScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Menu, { className: "Menu", filePath: "src/app/features/customer/pages/menu/menu.ts", lineNumber: 14 });
})();
export {
  Menu
};
//# sourceMappingURL=chunk-HUAI2VTR.js.map
