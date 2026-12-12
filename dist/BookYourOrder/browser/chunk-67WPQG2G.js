import {
  OrderService,
  guestLabel
} from "./chunk-RULYDL4B.js";
import {
  Component,
  CurrencyPipe,
  DatePipe,
  Input,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-5QXLLTL3.js";

// src/app/features/staff/components/order-ticket/order-ticket.ts
var _forTrack0 = ($index, $item) => $item.id + $item.p;
function OrderTicket_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 Seat ", ctx_r0.order().guest.seat, " ");
  }
}
function OrderTicket_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 8);
    \u0275\u0275domElement(1, "i", 18);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Outside hotel", ctx_r0.order().geoDistance ? " \xB7 " + ctx_r0.order().geoDistance + " m" : "");
  }
}
function OrderTicket_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 9);
    \u0275\u0275domElement(1, "i", 19);
    \u0275\u0275text(2, "Location unknown");
    \u0275\u0275domElementEnd();
  }
}
function OrderTicket_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Order ", ctx_r0.order().round);
  }
}
function OrderTicket_For_22_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const l_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(2, 1, l_r2.price * l_r2.qty, "INR", "symbol-narrow", "1.0-0"));
  }
}
function OrderTicket_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 20)(1, "span", 21);
    \u0275\u0275domElement(2, "span", 22);
    \u0275\u0275domElementStart(3, "span", 23)(4, "span", 24);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(6);
    \u0275\u0275domElementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275conditionalCreate(9, OrderTicket_For_22_Conditional_9_Template, 3, 6, "span", 25);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.dark() ? "" : "border-b border-dashed border-line last:border-0");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(l_r2.veg ? "bg-leaf" : "bg-red-600");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", l_r2.qty, " \xD7");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r2.name, " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.dark() ? "text-marigold-300" : "font-semibold text-forest-700");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r2.portion);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.dark() ? 9 : -1);
  }
}
function OrderTicket_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 15);
    \u0275\u0275domElement(1, "i", 26);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.order().note);
  }
}
function OrderTicket_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function OrderTicket_Conditional_26_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 29);
    \u0275\u0275domListener("click", function OrderTicket_Conditional_26_Case_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.set("preparing"));
    });
    \u0275\u0275domElement(1, "i", 30);
    \u0275\u0275text(2, "Start preparing");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "p", 31);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 32);
    \u0275\u0275domListener("click", function OrderTicket_Conditional_26_Case_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.remove());
    });
    \u0275\u0275domElement(7, "i", 33);
    \u0275\u0275text(8, "Remove this order");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("New order. ", \u0275\u0275pipeBind4(5, 3, ctx_r0.total(), "INR", "symbol-narrow", "1.0-0"), " before GST.");
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function OrderTicket_Conditional_26_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 27)(1, "p", 34);
    \u0275\u0275domElement(2, "i", 30);
    \u0275\u0275text(3, "Being cooked");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "button", 35);
    \u0275\u0275domListener("click", function OrderTicket_Conditional_26_Case_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.set("served"));
    });
    \u0275\u0275domElement(5, "i", 36);
    \u0275\u0275text(6, "Mark served");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function OrderTicket_Conditional_26_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 28);
    \u0275\u0275domElement(1, "i", 37);
    \u0275\u0275text(2, "Served");
    \u0275\u0275domElementEnd();
  }
}
function OrderTicket_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, OrderTicket_Conditional_26_Case_0_Template, 9, 8)(1, OrderTicket_Conditional_26_Case_1_Template, 7, 1, "div", 27)(2, OrderTicket_Conditional_26_Case_2_Template, 3, 0, "p", 28);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.status()) === "placed" ? 0 : tmp_1_0 === "preparing" ? 1 : 2);
  }
}
function OrderTicket_Conditional_27_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 41);
    \u0275\u0275domListener("click", function OrderTicket_Conditional_27_Case_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.set("preparing"));
    });
    \u0275\u0275domElement(1, "i", 30);
    \u0275\u0275text(2, "Start cooking");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function OrderTicket_Conditional_27_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 42);
    \u0275\u0275domListener("click", function OrderTicket_Conditional_27_Case_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.set("served"));
    });
    \u0275\u0275domElement(1, "i", 36);
    \u0275\u0275text(2, "Served to the table");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275domProperty("disabled", ctx_r0.busy());
  }
}
function OrderTicket_Conditional_27_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 40);
    \u0275\u0275domElement(1, "i", 37);
    \u0275\u0275text(2, "Served");
    \u0275\u0275domElementEnd();
  }
}
function OrderTicket_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, OrderTicket_Conditional_27_Case_0_Template, 3, 1, "button", 38)(1, OrderTicket_Conditional_27_Case_1_Template, 3, 1, "button", 39)(2, OrderTicket_Conditional_27_Case_2_Template, 3, 0, "p", 40);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.status()) === "placed" ? 0 : tmp_1_0 === "preparing" ? 1 : 2);
  }
}
var OrderTicket = class _OrderTicket {
  order = input.required(...ngDevMode ? [{ debugName: "order" }] : (
    /* istanbul ignore next */
    []
  ));
  mode = input("counter", ...ngDevMode ? [{ debugName: "mode" }] : (
    /* istanbul ignore next */
    []
  ));
  orders = inject(OrderService);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  status = computed(() => this.orders.statusOf(this.order()), ...ngDevMode ? [{ debugName: "status" }] : (
    /* istanbul ignore next */
    []
  ));
  dark = computed(() => this.mode() === "kitchen", ...ngDevMode ? [{ debugName: "dark" }] : (
    /* istanbul ignore next */
    []
  ));
  who = computed(() => guestLabel(this.order().guest), ...ngDevMode ? [{ debugName: "who" }] : (
    /* istanbul ignore next */
    []
  ));
  total = computed(() => this.order().lines.reduce((s, l) => s + l.price * l.qty, 0), ...ngDevMode ? [{ debugName: "total" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Minutes the order has waited in its current step. */
  waited = computed(() => {
    const o = this.order();
    const since = this.status() === "placed" ? o.createdAt : o.statusAt;
    return Math.max(0, Math.floor((this.orders.clock() - since) / 6e4));
  }, ...ngDevMode ? [{ debugName: "waited" }] : (
    /* istanbul ignore next */
    []
  ));
  late = computed(() => {
    const m = this.waited();
    return this.status() === "placed" ? m >= 3 ? 2 : m >= 1 ? 1 : 0 : m >= 15 ? 2 : m >= 8 ? 1 : 0;
  }, ...ngDevMode ? [{ debugName: "late" }] : (
    /* istanbul ignore next */
    []
  ));
  async remove() {
    if (!confirm(`Remove ${this.order().id}? The guest will see it as cancelled and it will not be billed.`))
      return;
    this.busy.set(true);
    this.error.set("");
    try {
      await this.orders.voidOrder(this.order().pk, this.order().geo === "outside" ? "Cancelled: it was sent from outside the hotel." : "Cancelled by the hotel.");
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.busy.set(false);
    }
  }
  async set(status) {
    this.busy.set(true);
    this.error.set("");
    try {
      await this.orders.setStatus(this.order().pk, status);
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.busy.set(false);
    }
  }
  static \u0275fac = function OrderTicket_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderTicket)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderTicket, selectors: [["app-order-ticket"]], inputs: { order: [1, "order"], mode: [1, "mode"] }, decls: 28, vars: 28, consts: [[1, "flex", "flex-col", "overflow-hidden", "rounded-3xl", "border-2", "transition"], [1, "flex", "items-start", "justify-between", "gap-3", "px-4", "pb-2", "pt-4"], [1, "flex", "items-baseline", "gap-2"], [1, "font-display", "text-3xl", "font-extrabold", "leading-none"], [1, "mt-1", "text-xs"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "font-bold"], [1, "rounded-full", "px-2.5", "py-1"], [1, "fa-solid", "fa-user", "mr-1"], ["title", "Phone location was away from the hotel", 1, "rounded-full", "bg-chili-500", "px-2.5", "py-1", "text-white"], ["title", "Customer did not share location", 1, "rounded-full", "bg-marigold-400", "px-2.5", "py-1", "text-forest-950"], [1, "rounded-full", "bg-marigold-400", "px-2.5", "py-1", "text-forest-950"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "px-3", "py-1.5", "text-xs", "font-bold", "tabular-nums"], [1, "fa-regular", "fa-clock"], [1, "px-4", "py-2"], [1, "flex", "items-center", "justify-between", "gap-3", "py-1.5", 3, "class"], [1, "mx-4", "mb-2", "rounded-xl", "bg-marigold-400", "px-3", "py-2", "text-sm", "font-semibold", "text-forest-950"], [1, "mt-auto", "px-4", "pb-4", "pt-2"], ["role", "alert", 1, "mb-2", "rounded-xl", "bg-chili-500/10", "px-3", "py-2", "text-sm", "font-semibold", "text-chili-600"], [1, "fa-solid", "fa-location-crosshairs", "mr-1"], [1, "fa-solid", "fa-location-pin-lock", "mr-1"], [1, "flex", "items-center", "justify-between", "gap-3", "py-1.5"], [1, "flex", "min-w-0", "items-center", "gap-2.5"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full"], [1, "min-w-0"], [1, "font-extrabold", "tabular-nums"], [1, "shrink-0", "text-sm", "tabular-nums", "text-muted"], [1, "fa-solid", "fa-comment-dots", "mr-1.5"], [1, "flex", "items-center", "gap-2"], [1, "rounded-xl", "bg-leaf/10", "px-3", "py-2.5", "text-center", "text-sm", "font-semibold", "text-leaf"], ["type", "button", 1, "h-12", "w-full", "rounded-2xl", "bg-forest-900", "font-display", "font-extrabold", "text-white", "transition", "hover:bg-forest-800", "active:scale-[.98]", "disabled:opacity-60", 3, "click", "disabled"], [1, "fa-solid", "fa-fire-burner", "mr-1.5"], [1, "mt-2", "text-center", "text-xs", "text-muted"], ["type", "button", 1, "mt-1", "h-9", "w-full", "rounded-xl", "text-xs", "font-bold", "text-chili-600", "hover:bg-chili-500/10", "disabled:opacity-60", 3, "click", "disabled"], [1, "fa-solid", "fa-trash-can", "mr-1"], [1, "flex-1", "rounded-xl", "bg-marigold-300/40", "px-3", "py-2.5", "text-center", "text-sm", "font-semibold", "text-marigold-600"], ["type", "button", 1, "h-11", "rounded-2xl", "bg-marigold-400", "px-4", "text-sm", "font-bold", "text-forest-950", "transition", "hover:bg-marigold-300", "disabled:opacity-60", 3, "click", "disabled"], [1, "fa-solid", "fa-utensils", "mr-1.5"], [1, "fa-solid", "fa-check", "mr-1.5"], ["type", "button", 1, "h-14", "w-full", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "transition", "hover:bg-marigold-300", "active:scale-[.98]", "disabled:opacity-60", 3, "disabled"], ["type", "button", 1, "h-14", "w-full", "rounded-2xl", "bg-leaf", "font-display", "text-lg", "font-extrabold", "text-white", "transition", "hover:brightness-110", "active:scale-[.98]", "disabled:opacity-60", 3, "disabled"], [1, "rounded-xl", "bg-white/10", "px-3", "py-3", "text-center", "text-sm", "font-semibold"], ["type", "button", 1, "h-14", "w-full", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "transition", "hover:bg-marigold-300", "active:scale-[.98]", "disabled:opacity-60", 3, "click", "disabled"], ["type", "button", 1, "h-14", "w-full", "rounded-2xl", "bg-leaf", "font-display", "text-lg", "font-extrabold", "text-white", "transition", "hover:brightness-110", "active:scale-[.98]", "disabled:opacity-60", 3, "click", "disabled"]], template: function OrderTicket_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "article", 0)(1, "header", 1)(2, "div")(3, "p", 2)(4, "span", 3);
      \u0275\u0275text(5);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "p", 4);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "date");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "p", 5)(10, "span", 6);
      \u0275\u0275domElement(11, "i", 7);
      \u0275\u0275text(12);
      \u0275\u0275conditionalCreate(13, OrderTicket_Conditional_13_Template, 1, 1);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(14, OrderTicket_Conditional_14_Template, 3, 1, "span", 8);
      \u0275\u0275conditionalCreate(15, OrderTicket_Conditional_15_Template, 3, 0, "span", 9);
      \u0275\u0275conditionalCreate(16, OrderTicket_Conditional_16_Template, 2, 1, "span", 10);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(17, "span", 11);
      \u0275\u0275domElement(18, "i", 12);
      \u0275\u0275text(19);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(20, "ul", 13);
      \u0275\u0275repeaterCreate(21, OrderTicket_For_22_Template, 10, 10, "li", 14, _forTrack0);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(23, OrderTicket_Conditional_23_Template, 3, 1, "p", 15);
      \u0275\u0275domElementStart(24, "footer", 16);
      \u0275\u0275conditionalCreate(25, OrderTicket_Conditional_25_Template, 2, 1, "p", 17);
      \u0275\u0275conditionalCreate(26, OrderTicket_Conditional_26_Template, 3, 1)(27, OrderTicket_Conditional_27_Template, 3, 1);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275classMap(ctx.dark() ? ctx.late() === 2 ? "border-chili-500 bg-forest-900 text-white" : "border-white/10 bg-forest-900 text-white" : ctx.status() === "placed" ? "border-marigold-500 bg-white shadow-[0_14px_34px_-18px_rgba(245,163,0,.8)]" : "border-line bg-white");
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.dark() ? "sm:text-4xl" : "");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1("Table ", ctx.order().table);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.dark() ? "text-white/60" : "text-muted");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate2(" ", ctx.order().id, " \xB7 ", \u0275\u0275pipeBind2(8, 25, ctx.order().createdAt, "h:mm a"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.dark() ? "bg-white/10" : "bg-forest-900/8 text-forest-900");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.who());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.order().guest.name && ctx.order().guest.seat ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.order().geo === "outside" ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.order().geo === "unknown" ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.order().round > 1 ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.late() === 2 ? "bg-chili-500 text-white" : ctx.late() === 1 ? "bg-marigold-400 text-forest-950" : ctx.dark() ? "bg-white/10 text-white" : "bg-paper text-ink");
      \u0275\u0275attribute("title", ctx.status() === "placed" ? "Waiting for the counter" : "In this step");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.waited(), " min ");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.dark() ? "text-lg" : "text-[15px]");
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.order().lines);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.order().note ? 23 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.error() ? 25 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.mode() === "counter" ? 26 : 27);
    }
  }, dependencies: [CurrencyPipe, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderTicket, [{
    type: Component,
    args: [{ selector: "app-order-ticket", imports: [CurrencyPipe, DatePipe], template: `<article
  class="flex flex-col overflow-hidden rounded-3xl border-2 transition"
  [class]="dark()
    ? (late() === 2 ? 'border-chili-500 bg-forest-900 text-white' : 'border-white/10 bg-forest-900 text-white')
    : (status() === 'placed' ? 'border-marigold-500 bg-white shadow-[0_14px_34px_-18px_rgba(245,163,0,.8)]' : 'border-line bg-white')"
>
  <header class="flex items-start justify-between gap-3 px-4 pb-2 pt-4">
    <div>
      <p class="flex items-baseline gap-2">
        <span class="font-display text-3xl font-extrabold leading-none" [class]="dark() ? 'sm:text-4xl' : ''">Table {{ order().table }}</span>
      </p>
      <p class="mt-1 text-xs" [class]="dark() ? 'text-white/60' : 'text-muted'">
        {{ order().id }} &middot; {{ order().createdAt | date: 'h:mm a' }}
      </p>
      <p class="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs font-bold">
        <span class="rounded-full px-2.5 py-1" [class]="dark() ? 'bg-white/10' : 'bg-forest-900/8 text-forest-900'"><i class="fa-solid fa-user mr-1"></i>{{ who() }}@if (order().guest.name && order().guest.seat) { &middot; Seat {{ order().guest.seat }} }</span>
        @if (order().geo === 'outside') { <span class="rounded-full bg-chili-500 px-2.5 py-1 text-white" title="Phone location was away from the hotel"><i class="fa-solid fa-location-crosshairs mr-1"></i>Outside hotel{{ order().geoDistance ? ' \xB7 ' + order().geoDistance + ' m' : '' }}</span> }
        @if (order().geo === 'unknown') { <span class="rounded-full bg-marigold-400 px-2.5 py-1 text-forest-950" title="Customer did not share location"><i class="fa-solid fa-location-pin-lock mr-1"></i>Location unknown</span> }
        @if (order().round > 1) { <span class="rounded-full bg-marigold-400 px-2.5 py-1 text-forest-950">Order {{ order().round }}</span> }
      </p>
    </div>
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums"
      [class]="late() === 2 ? 'bg-chili-500 text-white' : late() === 1 ? 'bg-marigold-400 text-forest-950' : (dark() ? 'bg-white/10 text-white' : 'bg-paper text-ink')"
      [attr.title]="status() === 'placed' ? 'Waiting for the counter' : 'In this step'"
    >
      <i class="fa-regular fa-clock"></i> {{ waited() }} min
    </span>
  </header>

  <ul class="px-4 py-2" [class]="dark() ? 'text-lg' : 'text-[15px]'">
    @for (l of order().lines; track l.id + l.p) {
      <li class="flex items-center justify-between gap-3 py-1.5" [class]="dark() ? '' : 'border-b border-dashed border-line last:border-0'">
        <span class="flex min-w-0 items-center gap-2.5">
          <span class="h-2.5 w-2.5 shrink-0 rounded-full" [class]="l.veg ? 'bg-leaf' : 'bg-red-600'"></span>
          <span class="min-w-0"><span class="font-extrabold tabular-nums">{{ l.qty }} &times;</span> {{ l.name }} <span [class]="dark() ? 'text-marigold-300' : 'font-semibold text-forest-700'">{{ l.portion }}</span></span>
        </span>
        @if (!dark()) { <span class="shrink-0 text-sm tabular-nums text-muted">{{ l.price * l.qty | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span> }
      </li>
    }
  </ul>

  @if (order().note) {
    <p class="mx-4 mb-2 rounded-xl bg-marigold-400 px-3 py-2 text-sm font-semibold text-forest-950"><i class="fa-solid fa-comment-dots mr-1.5"></i>{{ order().note }}</p>
  }

  <footer class="mt-auto px-4 pb-4 pt-2">
    @if (error()) {
      <p class="mb-2 rounded-xl bg-chili-500/10 px-3 py-2 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p>
    }
    @if (mode() === 'counter') {
      @switch (status()) {
        @case ('placed') {
          <button type="button" (click)="set('preparing')" [disabled]="busy()" class="h-12 w-full rounded-2xl bg-forest-900 font-display font-extrabold text-white transition hover:bg-forest-800 active:scale-[.98] disabled:opacity-60"><i class="fa-solid fa-fire-burner mr-1.5"></i>Start preparing</button>
          <p class="mt-2 text-center text-xs text-muted">New order. {{ total() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }} before GST.</p>
          <button type="button" (click)="remove()" [disabled]="busy()" class="mt-1 h-9 w-full rounded-xl text-xs font-bold text-chili-600 hover:bg-chili-500/10 disabled:opacity-60"><i class="fa-solid fa-trash-can mr-1"></i>Remove this order</button>
        }
        @case ('preparing') {
          <div class="flex items-center gap-2">
            <p class="flex-1 rounded-xl bg-marigold-300/40 px-3 py-2.5 text-center text-sm font-semibold text-marigold-600"><i class="fa-solid fa-fire-burner mr-1.5"></i>Being cooked</p>
            <button type="button" (click)="set('served')" [disabled]="busy()" class="h-11 rounded-2xl bg-marigold-400 px-4 text-sm font-bold text-forest-950 transition hover:bg-marigold-300 disabled:opacity-60"><i class="fa-solid fa-utensils mr-1.5"></i>Mark served</button>
          </div>
        }
        @default {
          <p class="rounded-xl bg-leaf/10 px-3 py-2.5 text-center text-sm font-semibold text-leaf"><i class="fa-solid fa-check mr-1.5"></i>Served</p>
        }
      }
    } @else {
      @switch (status()) {
        @case ('placed') {
          <button type="button" (click)="set('preparing')" [disabled]="busy()" class="h-14 w-full rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 transition hover:bg-marigold-300 active:scale-[.98] disabled:opacity-60"><i class="fa-solid fa-fire-burner mr-1.5"></i>Start cooking</button>
        }
        @case ('preparing') {
          <button type="button" (click)="set('served')" [disabled]="busy()" class="h-14 w-full rounded-2xl bg-leaf font-display text-lg font-extrabold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-60"><i class="fa-solid fa-utensils mr-1.5"></i>Served to the table</button>
        }
        @default {
          <p class="rounded-xl bg-white/10 px-3 py-3 text-center text-sm font-semibold"><i class="fa-solid fa-check mr-1.5"></i>Served</p>
        }
      }
    }
  </footer>
</article>
` }]
  }], null, { order: [{ type: Input, args: [{ isSignal: true, alias: "order", required: true }] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderTicket, { className: "OrderTicket", filePath: "src/app/features/staff/components/order-ticket/order-ticket.ts", lineNumber: 10 });
})();

export {
  OrderTicket
};
//# sourceMappingURL=chunk-67WPQG2G.js.map
