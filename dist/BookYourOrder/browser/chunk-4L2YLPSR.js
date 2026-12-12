import {
  OrderTicket
} from "./chunk-67WPQG2G.js";
import {
  StaffNotifyService
} from "./chunk-ES352B5E.js";
import {
  SoundService
} from "./chunk-C3VQB6PZ.js";
import {
  OrderService,
  STAGES,
  guestLabel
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
  CurrencyPipe,
  DatePipe,
  Input,
  Output,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate4
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/components/table-drawer/table-drawer.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.guest.id;
var _forTrack2 = ($index, $item) => $item.billNo;
var _forTrack3 = ($index, $item) => $item.id + $item.p;
function TableDrawer_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", (tmp_1_0 = ctx_r0.info()) == null ? null : tmp_1_0.name);
  }
}
function TableDrawer_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", (tmp_1_0 = ctx_r0.info()) == null ? null : tmp_1_0.seats, " seats ");
  }
}
function TableDrawer_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 10);
    \u0275\u0275text(1, "No orders at this table.");
    \u0275\u0275domElementEnd();
  }
}
function TableDrawer_Conditional_15_For_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const g_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 Seat ", g_r2.seat);
  }
}
function TableDrawer_Conditional_15_For_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const g_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(2, 1, g_r2.total, "INR", "symbol-narrow", "1.0-0"));
  }
}
function TableDrawer_Conditional_15_For_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 23);
    \u0275\u0275text(1, "Paid");
    \u0275\u0275domElementEnd();
  }
}
function TableDrawer_Conditional_15_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 14)(1, "span", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(4, TableDrawer_Conditional_15_For_4_Conditional_4_Template, 2, 1, "span", 20);
    \u0275\u0275domElementStart(5, "span", 21);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(7, TableDrawer_Conditional_15_For_4_Conditional_7_Template, 3, 6, "span", 22)(8, TableDrawer_Conditional_15_For_4_Conditional_8_Template, 2, 0, "span", 23);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const g_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.name(g_r2));
    \u0275\u0275advance();
    \u0275\u0275conditional(g_r2.name && g_r2.seat ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", g_r2.orders, " ", g_r2.orders === 1 ? "order" : "orders");
    \u0275\u0275advance();
    \u0275\u0275conditional(g_r2.total > 0 ? 7 : 8);
  }
}
function TableDrawer_Conditional_15_For_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const o_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 order ", o_r3.round, " ");
  }
}
function TableDrawer_Conditional_15_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 14)(1, "span")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275conditionalCreate(7, TableDrawer_Conditional_15_For_9_Conditional_7_Template, 1, 1);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "span", 24);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const o_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(o_r3.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\xB7 ", \u0275\u0275pipeBind2(6, 5, o_r3.createdAt, "h:mm a"), " \xB7 ", ctx_r0.name(o_r3.guest));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r3.round > 1 ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.label(ctx_r0.orders.statusOf(o_r3)));
  }
}
function TableDrawer_Conditional_15_Conditional_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 25)(1, "span")(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "span", 22);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currency");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const r_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r4.guestId ? r_r4.guestName : "Whole table");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("\xB7 Bill ", r_r4.billNo, " \xB7 ", r_r4.methodName || r_r4.method, " \xB7 ", \u0275\u0275pipeBind2(6, 5, r_r4.paidAt, "h:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(9, 8, r_r4.totals.total, "INR", "symbol-narrow", "1.0-0"));
  }
}
function TableDrawer_Conditional_15_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "h3", 15);
    \u0275\u0275text(1, "Already paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(2, "ul", 13);
    \u0275\u0275repeaterCreate(3, TableDrawer_Conditional_15_Conditional_10_For_4_Template, 10, 13, "li", 25, _forTrack2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.receipts());
  }
}
function TableDrawer_Conditional_15_For_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const x_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 Seat ", x_r6.guest.seat);
  }
}
function TableDrawer_Conditional_15_For_15_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 32)(1, "span")(2, "b", 35);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(4);
    \u0275\u0275domElementStart(5, "span", 20);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "span", 35);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currency");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const l_r7 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", l_r7.qty, " \xD7");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r7.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", l_r7.portion);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(9, 4, l_r7.price * l_r7.qty, "INR", "symbol-narrow", "1.0-0"));
  }
}
function TableDrawer_Conditional_15_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "section", 17)(1, "div", 26)(2, "p", 27);
    \u0275\u0275domElement(3, "i", 28);
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, TableDrawer_Conditional_15_For_15_Conditional_5_Template, 2, 1, "span", 29);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 30);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "ul", 31);
    \u0275\u0275repeaterCreate(10, TableDrawer_Conditional_15_For_15_For_11_Template, 10, 9, "li", 32, _forTrack3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "p", 33)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "currency");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "currency");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(19, "button", 34);
    \u0275\u0275domListener("click", function TableDrawer_Conditional_15_For_15_Template_button_click_19_listener() {
      const x_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.pay(x_r6.guest.id));
    });
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "currency");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const x_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", "Bill for " + ctx_r0.name(x_r6.guest));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.name(x_r6.guest));
    \u0275\u0275advance();
    \u0275\u0275conditional(x_r6.guest.name && x_r6.guest.seat ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(8, 9, x_r6.bill.totals.total, "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(x_r6.bill.lines);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Sub total ", \u0275\u0275pipeBind4(15, 14, x_r6.bill.totals.subtotal, "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("GST (", ctx_r0.menu.hotel().taxRate * 100, "%) ", \u0275\u0275pipeBind4(18, 19, x_r6.bill.totals.tax, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Mark ", ctx_r0.name(x_r6.guest), " as paid \xB7 ", \u0275\u0275pipeBind4(21, 24, x_r6.bill.totals.total, "INR", "symbol-narrow", "0.0-0"));
  }
}
function TableDrawer_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "h3", 12);
    \u0275\u0275text(1, "Guests");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(2, "ul", 13);
    \u0275\u0275repeaterCreate(3, TableDrawer_Conditional_15_For_4_Template, 9, 5, "li", 14, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "h3", 15);
    \u0275\u0275text(6, "Orders");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "ul", 13);
    \u0275\u0275repeaterCreate(8, TableDrawer_Conditional_15_For_9_Template, 10, 8, "li", 14, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(10, TableDrawer_Conditional_15_Conditional_10_Template, 5, 0);
    \u0275\u0275domElementStart(11, "h3", 15);
    \u0275\u0275text(12, "Separate bill for each customer");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "div", 16);
    \u0275\u0275repeaterCreate(14, TableDrawer_Conditional_15_For_15_Template, 22, 29, "section", 17, _forTrack1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.guests());
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.list());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.receipts().length ? 10 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.guestBills());
  }
}
function TableDrawer_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "p", 36);
    \u0275\u0275domElement(1, "i", 37);
    \u0275\u0275text(2, "Everything on this table is paid");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "button", 38);
    \u0275\u0275domListener("click", function TableDrawer_Conditional_16_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.clear());
    });
    \u0275\u0275text(4, "Clear the table");
    \u0275\u0275domElementEnd();
  }
}
function TableDrawer_Conditional_16_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 39);
    \u0275\u0275domElement(1, "i", 44);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.pending(), " ", ctx_r0.pending() === 1 ? "order is" : "orders are", " still being prepared.");
  }
}
function TableDrawer_Conditional_16_Conditional_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 45);
    \u0275\u0275domListener("click", function TableDrawer_Conditional_16_Conditional_2_For_5_Template_button_click_0_listener() {
      const m_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.method.set(m_r10.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const m_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.method() === m_r10.id ? "border-forest-900 bg-forest-900/5" : "border-line hover:border-forest-700/40");
    \u0275\u0275attribute("aria-checked", ctx_r0.method() === m_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r10.label === "Cash at the counter" ? "Cash" : m_r10.label);
  }
}
function TableDrawer_Conditional_16_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 46);
    \u0275\u0275domListener("click", function TableDrawer_Conditional_16_Conditional_2_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.pay(null));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("One person pays for everyone \xB7 ", \u0275\u0275pipeBind4(2, 1, ctx_r0.bill().totals.total, "INR", "symbol-narrow", "0.0-0"));
  }
}
function TableDrawer_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TableDrawer_Conditional_16_Conditional_2_Conditional_0_Template, 3, 2, "p", 39);
    \u0275\u0275domElementStart(1, "p", 40);
    \u0275\u0275text(2, "Paid by");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 41);
    \u0275\u0275repeaterCreate(4, TableDrawer_Conditional_16_Conditional_2_For_5_Template, 2, 4, "button", 42, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(6, TableDrawer_Conditional_16_Conditional_2_Conditional_6_Template, 3, 6, "button", 43);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.pending() > 0 ? 0 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.methods());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.guestBills().length > 1 ? 6 : -1);
  }
}
function TableDrawer_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 11);
    \u0275\u0275conditionalCreate(1, TableDrawer_Conditional_16_Conditional_1_Template, 5, 0)(2, TableDrawer_Conditional_16_Conditional_2_Template, 7, 2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.bill().lines.length === 0 ? 1 : 2);
  }
}
var TableDrawer = class _TableDrawer {
  /** Table number to show, or null when closed. */
  table = input(null, ...ngDevMode ? [{ debugName: "table" }] : (
    /* istanbul ignore next */
    []
  ));
  closed = output();
  orders = inject(OrderService);
  menu = inject(MenuService);
  notify = inject(NotificationService);
  methods = this.menu.methods;
  method = signal("", ...ngDevMode ? [{ debugName: "method" }] : (
    /* istanbul ignore next */
    []
  ));
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : (
    /* istanbul ignore next */
    []
  ));
  /** null = whole table, otherwise one guest's share. */
  who = signal(null, ...ngDevMode ? [{ debugName: "who" }] : (
    /* istanbul ignore next */
    []
  ));
  open = computed(() => this.table() !== null, ...ngDevMode ? [{ debugName: "open" }] : (
    /* istanbul ignore next */
    []
  ));
  list = computed(() => this.table() ? this.orders.ordersOf(this.table()) : [], ...ngDevMode ? [{ debugName: "list" }] : (
    /* istanbul ignore next */
    []
  ));
  guests = computed(() => this.table() ? this.orders.guestsOf(this.table()) : [], ...ngDevMode ? [{ debugName: "guests" }] : (
    /* istanbul ignore next */
    []
  ));
  bill = computed(() => this.table() ? this.orders.billFor(this.table(), this.who()) : { lines: [], totals: { subtotal: 0, tax: 0, total: 0 }, orderIds: [] }, ...ngDevMode ? [{ debugName: "bill" }] : (
    /* istanbul ignore next */
    []
  ));
  /** One separate bill per customer, each with its own lines, GST and total. */
  guestBills = computed(() => {
    const t = this.table();
    if (!t)
      return [];
    return this.guests().map((g) => ({ guest: g, bill: this.orders.billFor(t, g.id) })).filter((x) => x.bill.lines.length > 0);
  }, ...ngDevMode ? [{ debugName: "guestBills" }] : (
    /* istanbul ignore next */
    []
  ));
  receipts = computed(() => this.table() ? this.orders.receiptsOf(this.table()) : [], ...ngDevMode ? [{ debugName: "receipts" }] : (
    /* istanbul ignore next */
    []
  ));
  payable = computed(() => Math.round(this.bill().totals.total), ...ngDevMode ? [{ debugName: "payable" }] : (
    /* istanbul ignore next */
    []
  ));
  unpaidGuests = computed(() => this.guests().filter((g) => g.total > 0), ...ngDevMode ? [{ debugName: "unpaidGuests" }] : (
    /* istanbul ignore next */
    []
  ));
  pending = computed(() => this.list().filter((o) => !o.paidBill && this.orders.statusOf(o) !== "served").length, ...ngDevMode ? [{ debugName: "pending" }] : (
    /* istanbul ignore next */
    []
  ));
  info = computed(() => this.orders.tables().find((t) => t.number === this.table()), ...ngDevMode ? [{ debugName: "info" }] : (
    /* istanbul ignore next */
    []
  ));
  name = guestLabel;
  label = (s) => STAGES.find((x) => x.key === s)?.label ?? "";
  constructor() {
    effect(() => {
      document.body.style.overflow = this.open() ? "hidden" : "";
    });
    effect(() => {
      if (!this.method() && this.methods().length)
        this.method.set(this.methods()[0].id);
    });
    effect(() => {
      this.table();
      this.who.set(null);
    });
    effect(() => {
      const w = this.who();
      if (w && !this.guests().some((g) => g.id === w && g.total > 0))
        this.who.set(null);
    });
  }
  /** Pay one customer's own bill, or pass null to pay everyone on the table in one go. */
  async pay(guestId) {
    const t = this.table();
    if (!t || this.busy())
      return;
    this.busy.set(true);
    try {
      const g = this.guests().find((x) => x.id === guestId);
      const r = await this.orders.pay(this.method(), t, guestId);
      this.notify.success(`${g ? guestLabel(g) : "Whole table"} paid by ${r.methodName || r.method}. Bill ${r.billNo}.`, "Payment recorded");
    } catch (e) {
      this.notify.error(e.message);
    } finally {
      this.busy.set(false);
    }
  }
  async clear() {
    const t = this.table();
    if (!t || this.busy())
      return;
    this.busy.set(true);
    try {
      try {
        await this.orders.closeTable(t);
      } catch (e) {
        if (!window.confirm(`${e.message}. Close Table ${t} anyway?`))
          return;
        await this.orders.closeTable(t, true);
      }
      this.notify.info(`Table ${t} is free again.`, "Table cleared");
      this.closed.emit();
    } catch (e) {
      this.notify.error(e.message);
    } finally {
      this.busy.set(false);
    }
  }
  static \u0275fac = function TableDrawer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableDrawer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableDrawer, selectors: [["app-table-drawer"]], inputs: { table: [1, "table"] }, outputs: { closed: "closed" }, decls: 17, vars: 15, consts: [[1, "fixed", "inset-0", "z-50", "transition-[visibility]", 3, "keydown.escape"], ["aria-hidden", "true", 1, "absolute", "inset-0", "bg-forest-950/60", "backdrop-blur-[2px]", "transition-opacity", "duration-300", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "td-title", 1, "absolute", "inset-x-0", "bottom-0", "flex", "max-h-[92dvh]", "flex-col", "overflow-hidden", "rounded-t-[28px]", "bg-white", "shadow-2xl", "transition-transform", "duration-300", "ease-out", "md:inset-y-0", "md:left-auto", "md:right-0", "md:max-h-none", "md:w-[480px]", "md:rounded-none", "md:rounded-l-[28px]"], [1, "flex", "items-center", "justify-between", "border-b", "border-line", "px-5", "py-4"], ["id", "td-title", 1, "font-display", "text-2xl", "font-extrabold"], [1, "text-base", "font-bold", "text-muted"], [1, "text-sm", "text-muted"], ["type", "button", "aria-label", "Close", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "bg-paper", "hover:bg-line", 3, "click"], [1, "fa-solid", "fa-xmark"], [1, "flex-1", "overflow-y-auto", "px-5", "py-4"], [1, "rounded-2xl", "bg-paper", "px-4", "py-10", "text-center", "text-muted"], [1, "border-t", "border-line", "bg-white", "px-5", "pb-5", "pt-4"], [1, "text-sm", "font-bold", "text-muted"], [1, "mt-2", "space-y-2"], [1, "flex", "items-center", "justify-between", "gap-3", "rounded-2xl", "bg-paper", "px-4", "py-3", "text-sm"], [1, "mt-6", "text-sm", "font-bold", "text-muted"], [1, "mt-2", "space-y-3"], [1, "rounded-2xl", "border", "border-line", "p-4"], [1, "min-w-0"], [1, "font-bold"], [1, "text-muted"], [1, "block", "text-xs", "text-muted"], [1, "font-bold", "tabular-nums"], [1, "rounded-full", "bg-leaf/15", "px-3", "py-1", "text-xs", "font-bold", "text-leaf"], [1, "rounded-full", "bg-white", "px-3", "py-1", "text-xs", "font-bold", "text-forest-800"], [1, "flex", "items-center", "justify-between", "gap-3", "rounded-2xl", "bg-leaf/10", "px-4", "py-3", "text-sm"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "font-display", "text-lg", "font-extrabold"], [1, "fa-solid", "fa-user", "mr-1.5", "text-sm", "text-forest-700"], [1, "text-sm", "font-semibold", "text-muted"], [1, "font-display", "text-lg", "font-extrabold", "tabular-nums"], [1, "mt-2", "divide-y", "divide-line", "text-sm"], [1, "flex", "justify-between", "gap-3", "py-2"], [1, "mt-1.5", "flex", "justify-between", "text-xs", "text-muted"], ["type", "button", 1, "mt-3", "flex", "h-12", "w-full", "items-center", "justify-center", "gap-2", "rounded-xl", "bg-marigold-400", "font-display", "font-extrabold", "text-forest-950", "transition", "hover:bg-marigold-300", "active:scale-[.99]", 3, "click"], [1, "tabular-nums"], [1, "rounded-2xl", "bg-leaf/10", "px-4", "py-3", "text-center", "text-sm", "font-semibold", "text-leaf"], [1, "fa-solid", "fa-circle-check", "mr-1.5"], ["type", "button", 1, "mt-3", "h-12", "w-full", "rounded-2xl", "bg-forest-900", "font-display", "font-extrabold", "text-white", "hover:bg-forest-800", 3, "click"], [1, "mb-3", "rounded-xl", "bg-marigold-300/40", "px-3", "py-2", "text-sm", "font-semibold", "text-marigold-600"], [1, "mb-2", "text-xs", "font-semibold", "text-muted"], ["role", "radiogroup", "aria-label", "Payment method", 1, "grid", "grid-cols-3", "gap-2"], ["type", "button", "role", "radio", 1, "rounded-xl", "border-2", "px-2", "py-2.5", "text-xs", "font-bold", "leading-tight", "transition", 3, "class"], ["type", "button", 1, "mt-3", "h-11", "w-full", "rounded-xl", "text-sm", "font-bold", "ring-1", "ring-line", "transition", "hover:bg-paper"], [1, "fa-solid", "fa-triangle-exclamation", "mr-1.5"], ["type", "button", "role", "radio", 1, "rounded-xl", "border-2", "px-2", "py-2.5", "text-xs", "font-bold", "leading-tight", "transition", 3, "click"], ["type", "button", 1, "mt-3", "h-11", "w-full", "rounded-xl", "text-sm", "font-bold", "ring-1", "ring-line", "transition", "hover:bg-paper", 3, "click"]], template: function TableDrawer_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275domListener("keydown.escape", function TableDrawer_Template_div_keydown_escape_0_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElementStart(1, "div", 1);
      \u0275\u0275domListener("click", function TableDrawer_Template_div_click_1_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "aside", 2)(3, "div", 3)(4, "div")(5, "h2", 4);
      \u0275\u0275text(6);
      \u0275\u0275conditionalCreate(7, TableDrawer_Conditional_7_Template, 2, 1, "span", 5);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(8, "p", 6);
      \u0275\u0275text(9);
      \u0275\u0275conditionalCreate(10, TableDrawer_Conditional_10_Template, 1, 1);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(11, "button", 7);
      \u0275\u0275domListener("click", function TableDrawer_Template_button_click_11_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElement(12, "i", 8);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(13, "div", 9);
      \u0275\u0275conditionalCreate(14, TableDrawer_Conditional_14_Template, 2, 0, "p", 10)(15, TableDrawer_Conditional_15_Template, 16, 1);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(16, TableDrawer_Conditional_16_Template, 3, 1, "div", 11);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      let tmp_4_0;
      let tmp_6_0;
      \u0275\u0275classMap(ctx.open() ? "visible" : "invisible delay-300");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.open() ? "opacity-100" : "opacity-0");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.open() ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Table ", ctx.table());
      \u0275\u0275advance();
      \u0275\u0275conditional(((tmp_4_0 = ctx.info()) == null ? null : tmp_4_0.name) ? 7 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate4("", ctx.guests().length, " ", ctx.guests().length === 1 ? "guest" : "guests", " \xB7 ", ctx.list().length, " ", ctx.list().length === 1 ? "order" : "orders");
      \u0275\u0275advance();
      \u0275\u0275conditional(((tmp_6_0 = ctx.info()) == null ? null : tmp_6_0.seats) ? 10 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.list().length === 0 ? 14 : 15);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.list().length ? 16 : -1);
    }
  }, dependencies: [CurrencyPipe, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableDrawer, [{
    type: Component,
    args: [{ selector: "app-table-drawer", imports: [CurrencyPipe, DatePipe], template: `<div class="fixed inset-0 z-50 transition-[visibility]" [class]="open() ? 'visible' : 'invisible delay-300'" (keydown.escape)="closed.emit()">
  <div class="absolute inset-0 bg-forest-950/60 backdrop-blur-[2px] transition-opacity duration-300" [class]="open() ? 'opacity-100' : 'opacity-0'" (click)="closed.emit()" aria-hidden="true"></div>

  <aside role="dialog" aria-modal="true" aria-labelledby="td-title" class="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl transition-transform duration-300 ease-out md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[480px] md:rounded-none md:rounded-l-[28px]"
    [class]="open() ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'">
    <div class="flex items-center justify-between border-b border-line px-5 py-4">
      <div>
        <h2 id="td-title" class="font-display text-2xl font-extrabold">Table {{ table() }}@if (info()?.name) { <span class="text-base font-bold text-muted"> \xB7 {{ info()?.name }}</span> }</h2>
        <p class="text-sm text-muted">{{ guests().length }} {{ guests().length === 1 ? 'guest' : 'guests' }} \xB7 {{ list().length }} {{ list().length === 1 ? 'order' : 'orders' }}@if (info()?.seats) { \xB7 {{ info()?.seats }} seats }</p>
      </div>
      <button type="button" (click)="closed.emit()" class="grid h-10 w-10 place-items-center rounded-full bg-paper hover:bg-line" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
    </div>

    <div class="flex-1 overflow-y-auto px-5 py-4">
      @if (list().length === 0) {
        <p class="rounded-2xl bg-paper px-4 py-10 text-center text-muted">No orders at this table.</p>
      } @else {
        <h3 class="text-sm font-bold text-muted">Guests</h3>
        <ul class="mt-2 space-y-2">
          @for (g of guests(); track g.id) {
            <li class="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3 text-sm">
              <span class="min-w-0"><span class="font-bold">{{ name(g) }}</span>@if (g.name && g.seat) { <span class="text-muted"> \xB7 Seat {{ g.seat }}</span> }<span class="block text-xs text-muted">{{ g.orders }} {{ g.orders === 1 ? 'order' : 'orders' }}</span></span>
              @if (g.total > 0) { <span class="font-bold tabular-nums">{{ g.total | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span> } @else { <span class="rounded-full bg-leaf/15 px-3 py-1 text-xs font-bold text-leaf">Paid</span> }
            </li>
          }
        </ul>

        <h3 class="mt-6 text-sm font-bold text-muted">Orders</h3>
        <ul class="mt-2 space-y-2">
          @for (o of list(); track o.id) {
            <li class="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3 text-sm">
              <span><span class="font-bold">{{ o.id }}</span> <span class="text-muted">&middot; {{ o.createdAt | date: 'h:mm a' }} &middot; {{ name(o.guest) }}@if (o.round > 1) { &middot; order {{ o.round }} }</span></span>
              <span class="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest-800">{{ label(orders.statusOf(o)) }}</span>
            </li>
          }
        </ul>

        @if (receipts().length) {
          <h3 class="mt-6 text-sm font-bold text-muted">Already paid</h3>
          <ul class="mt-2 space-y-2">
            @for (r of receipts(); track r.billNo) {
              <li class="flex items-center justify-between gap-3 rounded-2xl bg-leaf/10 px-4 py-3 text-sm"><span><b>{{ r.guestId ? r.guestName : 'Whole table' }}</b> <span class="text-muted">\xB7 Bill {{ r.billNo }} \xB7 {{ r.methodName || r.method }} \xB7 {{ r.paidAt | date: 'h:mm a' }}</span></span><span class="font-bold tabular-nums">{{ r.totals.total | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span></li>
            }
          </ul>
        }

        <h3 class="mt-6 text-sm font-bold text-muted">Separate bill for each customer</h3>
        <div class="mt-2 space-y-3">
          @for (x of guestBills(); track x.guest.id) {
            <section class="rounded-2xl border border-line p-4" [attr.aria-label]="'Bill for ' + name(x.guest)">
              <div class="flex items-center justify-between gap-2">
                <p class="font-display text-lg font-extrabold"><i class="fa-solid fa-user mr-1.5 text-sm text-forest-700"></i>{{ name(x.guest) }}@if (x.guest.name && x.guest.seat) { <span class="text-sm font-semibold text-muted"> \xB7 Seat {{ x.guest.seat }}</span> }</p>
                <span class="font-display text-lg font-extrabold tabular-nums">{{ x.bill.totals.total | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
              </div>
              <ul class="mt-2 divide-y divide-line text-sm">
                @for (l of x.bill.lines; track l.id + l.p) {
                  <li class="flex justify-between gap-3 py-2"><span><b class="tabular-nums">{{ l.qty }} &times;</b> {{ l.name }} <span class="text-muted">\xB7 {{ l.portion }}</span></span><span class="tabular-nums">{{ l.price * l.qty | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span></li>
                }
              </ul>
              <p class="mt-1.5 flex justify-between text-xs text-muted"><span>Sub total {{ x.bill.totals.subtotal | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span><span>GST ({{ menu.hotel().taxRate * 100 }}%) {{ x.bill.totals.tax | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</span></p>
              <button type="button" (click)="pay(x.guest.id)" class="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-marigold-400 font-display font-extrabold text-forest-950 transition hover:bg-marigold-300 active:scale-[.99]">Mark {{ name(x.guest) }} as paid &middot; {{ x.bill.totals.total | currency: 'INR' : 'symbol-narrow' : '0.0-0' }}</button>
            </section>
          }
        </div>
      }
    </div>

    @if (list().length) {
      <div class="border-t border-line bg-white px-5 pb-5 pt-4">
        @if (bill().lines.length === 0) {
          <p class="rounded-2xl bg-leaf/10 px-4 py-3 text-center text-sm font-semibold text-leaf"><i class="fa-solid fa-circle-check mr-1.5"></i>Everything on this table is paid</p>
          <button type="button" (click)="clear()" class="mt-3 h-12 w-full rounded-2xl bg-forest-900 font-display font-extrabold text-white hover:bg-forest-800">Clear the table</button>
        } @else {
          @if (pending() > 0) { <p class="mb-3 rounded-xl bg-marigold-300/40 px-3 py-2 text-sm font-semibold text-marigold-600"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>{{ pending() }} {{ pending() === 1 ? 'order is' : 'orders are' }} still being prepared.</p> }
          <p class="mb-2 text-xs font-semibold text-muted">Paid by</p>
          <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Payment method">
            @for (m of methods(); track m.id) {
              <button type="button" role="radio" [attr.aria-checked]="method() === m.id" (click)="method.set(m.id)" class="rounded-xl border-2 px-2 py-2.5 text-xs font-bold leading-tight transition" [class]="method() === m.id ? 'border-forest-900 bg-forest-900/5' : 'border-line hover:border-forest-700/40'">{{ m.label === 'Cash at the counter' ? 'Cash' : m.label }}</button>
            }
          </div>
          @if (guestBills().length > 1) {
            <button type="button" (click)="pay(null)" class="mt-3 h-11 w-full rounded-xl text-sm font-bold ring-1 ring-line transition hover:bg-paper">One person pays for everyone &middot; {{ bill().totals.total | currency: 'INR' : 'symbol-narrow' : '0.0-0' }}</button>
          }
        }
      </div>
    }
  </aside>
</div>
` }]
  }], () => [], { table: [{ type: Input, args: [{ isSignal: true, alias: "table", required: false }] }], closed: [{ type: Output, args: ["closed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableDrawer, { className: "TableDrawer", filePath: "src/app/features/staff/components/table-drawer/table-drawer.ts", lineNumber: 12 });
})();

// src/app/features/staff/pages/counter/counter.ts
var _forTrack02 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.key;
var _forTrack22 = ($index, $item) => $item.number;
function Counter_Conditional_27_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function Counter_Conditional_27_For_2_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const a_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selected.set(a_r3.table));
    });
    \u0275\u0275text(1, "Open bill");
    \u0275\u0275elementEnd();
  }
}
function Counter_Conditional_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275elementStart(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, Counter_Conditional_27_For_2_Conditional_6_Template, 2, 0, "button", 21);
    \u0275\u0275elementStart(7, "button", 22);
    \u0275\u0275listener("click", function Counter_Conditional_27_For_2_Template_button_click_7_listener() {
      const a_r3 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.orders.resolveAlert(a_r3.id));
    });
    \u0275\u0275text(8, "Done");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(a_r3.type === "bill" ? "fa-receipt" : "fa-bell");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("Table ", a_r3.table, "", a_r3.guestName ? " (" + a_r3.guestName + ")" : "", " ", a_r3.type === "bill" ? "wants the bill" : "called a waiter");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.minutesAgo(a_r3.at), " min ago");
    \u0275\u0275advance();
    \u0275\u0275conditional(a_r3.type === "bill" ? 6 : -1);
  }
}
function Counter_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11);
    \u0275\u0275repeaterCreate(1, Counter_Conditional_27_For_2_Template, 9, 7, "div", 17, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.orders.pendingAlerts());
  }
}
function Counter_Conditional_35_For_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275element(4, "i", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r6.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r6.sub);
  }
}
function Counter_Conditional_35_For_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 43);
  }
  if (rf & 2) {
    const o_r7 = ctx.$implicit;
    \u0275\u0275property("order", o_r7);
  }
}
function Counter_Conditional_35_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Counter_Conditional_35_For_15_Conditional_0_Template, 6, 2, "p", 42);
    \u0275\u0275repeaterCreate(1, Counter_Conditional_35_For_15_For_2_Template, 1, 1, "app-order-ticket", 43, _forTrack02);
  }
  if (rf & 2) {
    const g_r6 = ctx.$implicit;
    \u0275\u0275conditional(g_r6.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r6.orders);
  }
}
function Counter_Conditional_35_ForEmpty_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "No new orders. When a guest sends one, it shows up here with a sound.");
    \u0275\u0275elementEnd();
  }
}
function Counter_Conditional_35_For_24_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275element(4, "i", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r8.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r8.sub);
  }
}
function Counter_Conditional_35_For_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 43);
  }
  if (rf & 2) {
    const o_r9 = ctx.$implicit;
    \u0275\u0275property("order", o_r9);
  }
}
function Counter_Conditional_35_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Counter_Conditional_35_For_24_Conditional_0_Template, 6, 2, "p", 42);
    \u0275\u0275repeaterCreate(1, Counter_Conditional_35_For_24_For_2_Template, 1, 1, "app-order-ticket", 43, _forTrack02);
  }
  if (rf & 2) {
    const g_r8 = ctx.$implicit;
    \u0275\u0275conditional(g_r8.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r8.orders);
  }
}
function Counter_Conditional_35_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1, "Nothing is being cooked right now.");
    \u0275\u0275elementEnd();
  }
}
function Counter_Conditional_35_For_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275element(4, "i", 46);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r10.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r10.sub);
  }
}
function Counter_Conditional_35_For_33_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-order-ticket", 43);
  }
  if (rf & 2) {
    const o_r11 = ctx.$implicit;
    \u0275\u0275property("order", o_r11);
  }
}
function Counter_Conditional_35_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Counter_Conditional_35_For_33_Conditional_0_Template, 6, 2, "p", 42);
    \u0275\u0275repeaterCreate(1, Counter_Conditional_35_For_33_For_2_Template, 1, 1, "app-order-ticket", 43, _forTrack02);
  }
  if (rf & 2) {
    const g_r10 = ctx.$implicit;
    \u0275\u0275conditional(g_r10.label ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r10.orders);
  }
}
function Counter_Conditional_35_ForEmpty_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, "Served orders that are not paid yet stay here.");
    \u0275\u0275elementEnd();
  }
}
function Counter_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 25);
    \u0275\u0275text(2, "Arrange");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 26);
    \u0275\u0275listener("click", function Counter_Conditional_35_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.orders.grouped.set(true));
    });
    \u0275\u0275text(4, "By table and customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 26);
    \u0275\u0275listener("click", function Counter_Conditional_35_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.orders.grouped.set(false));
    });
    \u0275\u0275text(6, "By time");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 27)(8, "section", 28)(9, "h2", 29);
    \u0275\u0275text(10, " New orders ");
    \u0275\u0275elementStart(11, "span", 30);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 31);
    \u0275\u0275repeaterCreate(14, Counter_Conditional_35_For_15_Template, 3, 1, null, null, _forTrack12, false, Counter_Conditional_35_ForEmpty_16_Template, 2, 0, "p", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "section", 33)(18, "h2", 34);
    \u0275\u0275text(19, " Preparing ");
    \u0275\u0275elementStart(20, "span", 35);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 31);
    \u0275\u0275repeaterCreate(23, Counter_Conditional_35_For_24_Template, 3, 1, null, null, _forTrack12);
    \u0275\u0275conditionalCreate(25, Counter_Conditional_35_Conditional_25_Template, 2, 0, "p", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "section", 37)(27, "h2", 38);
    \u0275\u0275text(28, " Served ");
    \u0275\u0275elementStart(29, "span", 39);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 40);
    \u0275\u0275repeaterCreate(32, Counter_Conditional_35_For_33_Template, 3, 1, null, null, _forTrack12, false, Counter_Conditional_35_ForEmpty_34_Template, 2, 0, "p", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classMap(ctx_r3.orders.grouped() ? "bg-marigold-400 text-forest-950" : "bg-white ring-1 ring-line");
    \u0275\u0275attribute("aria-pressed", ctx_r3.orders.grouped());
    \u0275\u0275advance(2);
    \u0275\u0275classMap(!ctx_r3.orders.grouped() ? "bg-marigold-400 text-forest-950" : "bg-white ring-1 ring-line");
    \u0275\u0275attribute("aria-pressed", !ctx_r3.orders.grouped());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r3.orders.newOrders().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.orders.groups(ctx_r3.orders.newOrders()));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r3.orders.cooking().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.orders.groups(ctx_r3.orders.cooking()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.orders.cooking().length ? 25 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.orders.served().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.orders.groups(ctx_r3.orders.served()));
  }
}
function Counter_Conditional_36_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275elementEnd();
  }
}
function Counter_Conditional_36_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", t_r13.guests.length, " ", t_r13.guests.length === 1 ? "guest" : "guests", " \xB7 ", t_r13.seats, " seats");
  }
}
function Counter_Conditional_36_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Tap to view ");
  }
}
function Counter_Conditional_36_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const t_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate3(" ", t_r13.items, " ", t_r13.items === 1 ? "item" : "items", " \xB7 ", \u0275\u0275pipeBind4(1, 3, t_r13.total, "INR", "symbol-narrow", "1.0-0"), " ");
  }
}
function Counter_Conditional_36_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 53);
    \u0275\u0275listener("click", function Counter_Conditional_36_For_2_Template_button_click_1_listener() {
      const t_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selected.set(t_r13.number));
    });
    \u0275\u0275elementStart(2, "span", 54)(3, "span", 55);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, Counter_Conditional_36_For_2_Conditional_5_Template, 2, 0, "span", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 57);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, Counter_Conditional_36_For_2_Conditional_8_Template, 3, 3, "span", 58);
    \u0275\u0275elementStart(9, "span", 59);
    \u0275\u0275conditionalCreate(10, Counter_Conditional_36_For_2_Conditional_10_Template, 1, 0)(11, Counter_Conditional_36_For_2_Conditional_11_Template, 2, 8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r13 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.stateStyle[t_r13.state]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r13.number);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r13.state === "bill" ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.stateLabel[t_r13.state]);
    \u0275\u0275advance();
    \u0275\u0275conditional(t_r13.guests.length ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(t_r13.state === "free" ? 10 : 11);
  }
}
function Counter_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 47);
    \u0275\u0275repeaterCreate(1, Counter_Conditional_36_For_2_Template, 12, 7, "li", null, _forTrack22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 48)(4, "span");
    \u0275\u0275element(5, "i", 49);
    \u0275\u0275text(6, "Free");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275element(8, "i", 50);
    \u0275\u0275text(9, "Eating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275element(11, "i", 51);
    \u0275\u0275text(12, "Wants the bill");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275element(14, "i", 52);
    \u0275\u0275text(15, "Paid, not cleared");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.orders.tables());
  }
}
var Counter = class _Counter {
  orders = inject(OrderService);
  sound = inject(SoundService);
  notify = inject(NotificationService);
  attn = inject(StaffNotifyService);
  tab = signal("orders", ...ngDevMode ? [{ debugName: "tab" }] : (
    /* istanbul ignore next */
    []
  ));
  selected = signal(null, ...ngDevMode ? [{ debugName: "selected" }] : (
    /* istanbul ignore next */
    []
  ));
  tableCount = computed(() => this.orders.tables().length, ...ngDevMode ? [{ debugName: "tableCount" }] : (
    /* istanbul ignore next */
    []
  ));
  stateStyle = {
    free: "border-line bg-white text-muted",
    occupied: "border-marigold-500/60 bg-marigold-300/25 text-ink",
    bill: "border-chili-500 bg-chili-500/10 text-ink",
    paid: "border-leaf/50 bg-leaf/10 text-ink"
  };
  stateLabel = {
    free: "Free",
    occupied: "Eating",
    bill: "Wants the bill",
    paid: "Paid"
  };
  seenOrders = null;
  seenAlerts = null;
  constructor() {
    effect(() => {
      const list = this.orders.newOrders();
      untracked(() => {
        const ids = new Set(list.map((o) => o.id));
        if (this.seenOrders) {
          for (const o of list) {
            if (this.seenOrders.has(o.id))
              continue;
            this.sound.chime("order");
            this.attn.attention(`New order - Table ${o.table}`);
            const items = o.lines.map((l) => `${l.qty} ${l.name} (${l.portion})`).join(", ");
            this.notify.info(`${items} \xB7 ${o.guest.name || (o.guest.seat ? "Seat " + o.guest.seat : "Guest")}`, `Table ${o.table}: new order`);
          }
        }
        this.seenOrders = ids;
      });
    });
    effect(() => {
      const list = this.orders.pendingAlerts();
      untracked(() => {
        const ids = new Set(list.map((a) => a.id));
        if (this.seenAlerts) {
          for (const a of list) {
            if (this.seenAlerts.has(a.id))
              continue;
            this.sound.chime("alert");
            this.attn.attention(`Table ${a.table} needs you`);
            this.notify.warning(a.type === "bill" ? `${a.guestName || "A guest"} wants to pay. Open the table to take payment.` : "Needs a waiter at the table.", `Table ${a.table}`);
          }
        }
        this.seenAlerts = ids;
      });
    });
  }
  occupied() {
    return this.orders.tables().filter((t) => t.state !== "free").length;
  }
  minutesAgo(at) {
    return Math.max(0, Math.floor((this.orders.clock() - at) / 6e4));
  }
  static \u0275fac = function Counter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Counter)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Counter, selectors: [["app-counter"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 38, vars: 21, consts: [[1, "mx-auto", "w-full", "max-w-[1600px]", "flex-1", "px-4", "pb-16", "pt-5", "sm:px-6"], [1, "sr-only"], ["aria-label", "Summary", 1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-2xl", "p-4"], [1, "text-sm", "font-semibold", "text-muted"], [1, "font-display", "text-3xl", "font-extrabold", "tabular-nums"], [1, "rounded-2xl", "bg-white", "p-4", "ring-1", "ring-line"], [1, "text-lg", "font-bold", "text-muted"], [1, "rounded-2xl", "bg-forest-900", "p-4", "text-white"], [1, "text-sm", "font-semibold", "text-white/65"], [1, "font-display", "text-3xl", "font-extrabold", "tabular-nums", "text-marigold-400"], ["aria-label", "Requests from tables", "aria-live", "polite", 1, "mt-4", "flex", "flex-wrap", "gap-2"], ["role", "tablist", "aria-label", "Counter views", 1, "mt-5", "flex", "items-center", "gap-2"], ["type", "button", "role", "tab", 1, "h-11", "rounded-full", "px-5", "text-sm", "font-bold", "transition", 3, "click"], [1, "fa-solid", "fa-list-check", "mr-1.5"], [1, "fa-solid", "fa-chair", "mr-1.5"], [3, "closed", "table"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "bg-chili-500", "py-2", "pl-4", "pr-2", "text-white", "shadow"], [1, "fa-solid"], [1, "text-sm", "font-bold"], [1, "text-xs", "text-white/75"], ["type", "button", 1, "rounded-xl", "bg-white", "px-3", "py-1.5", "text-xs", "font-bold", "text-chili-600", "hover:bg-marigold-300"], ["type", "button", 1, "rounded-xl", "bg-white/20", "px-3", "py-1.5", "text-xs", "font-bold", "hover:bg-white/30", 3, "click"], ["type", "button", 1, "rounded-xl", "bg-white", "px-3", "py-1.5", "text-xs", "font-bold", "text-chili-600", "hover:bg-marigold-300", 3, "click"], ["role", "group", "aria-label", "How to arrange orders", 1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2", "text-sm"], [1, "font-semibold", "text-muted"], ["type", "button", 1, "h-9", "rounded-full", "px-4", "font-bold", "transition", 3, "click"], [1, "mt-4", "grid", "items-start", "gap-5", "md:grid-cols-2", "xl:grid-cols-3"], ["aria-labelledby", "col-new", 1, "rounded-[28px]", "bg-marigold-300/25", "p-3", "ring-1", "ring-marigold-500/30"], ["id", "col-new", 1, "flex", "items-center", "justify-between", "px-2", "pb-3", "pt-1", "font-display", "text-lg", "font-extrabold"], [1, "grid", "h-7", "min-w-7", "place-items-center", "rounded-full", "bg-marigold-500", "px-2", "text-sm", "text-forest-950"], [1, "space-y-3"], [1, "rounded-2xl", "bg-white/70", "px-4", "py-10", "text-center", "text-sm", "text-muted"], ["aria-labelledby", "col-kitchen", 1, "rounded-[28px]", "bg-white", "p-3", "ring-1", "ring-line"], ["id", "col-kitchen", 1, "flex", "items-center", "justify-between", "px-2", "pb-3", "pt-1", "font-display", "text-lg", "font-extrabold"], [1, "grid", "h-7", "min-w-7", "place-items-center", "rounded-full", "bg-paper", "px-2", "text-sm"], [1, "rounded-2xl", "bg-paper", "px-4", "py-10", "text-center", "text-sm", "text-muted"], ["aria-labelledby", "col-ready", 1, "rounded-[28px]", "bg-leaf/10", "p-3", "ring-1", "ring-leaf/25", "md:col-span-2", "xl:col-span-1"], ["id", "col-ready", 1, "flex", "items-center", "justify-between", "px-2", "pb-3", "pt-1", "font-display", "text-lg", "font-extrabold"], [1, "grid", "h-7", "min-w-7", "place-items-center", "rounded-full", "bg-leaf", "px-2", "text-sm", "text-white"], [1, "grid", "gap-3", "md:grid-cols-2", "xl:grid-cols-1"], [1, "rounded-2xl", "bg-white/70", "px-4", "py-10", "text-center", "text-sm", "text-muted", "md:col-span-2", "xl:col-span-1"], [1, "col-span-full", "flex", "items-center", "gap-2", "px-1", "pt-1", "text-sm", "font-bold"], ["mode", "counter", 3, "order"], [1, "rounded-full", "bg-forest-800", "px-3", "py-1", "text-white"], [1, "opacity-80"], [1, "fa-solid", "fa-user", "mr-1", "text-xs"], [1, "mt-4", "grid", "grid-cols-2", "gap-3", "sm:grid-cols-3", "lg:grid-cols-4", "xl:grid-cols-6"], [1, "mt-4", "flex", "flex-wrap", "gap-x-5", "gap-y-1", "text-xs", "text-muted"], [1, "fa-solid", "fa-square", "mr-1", "text-line"], [1, "fa-solid", "fa-square", "mr-1", "text-marigold-500"], [1, "fa-solid", "fa-square", "mr-1", "text-chili-500"], [1, "fa-solid", "fa-square", "mr-1", "text-leaf"], ["type", "button", 1, "flex", "h-full", "w-full", "flex-col", "items-start", "rounded-3xl", "border-2", "p-4", "text-left", "transition", "hover:-translate-y-0.5", "hover:shadow-lg", 3, "click"], [1, "flex", "w-full", "items-center", "justify-between"], [1, "font-display", "text-3xl", "font-extrabold", "leading-none"], [1, "ring", "grid", "h-7", "w-7", "place-items-center", "rounded-full", "bg-chili-500", "text-xs", "text-white"], [1, "mt-3", "text-sm", "font-bold"], [1, "text-xs", "font-semibold", "text-forest-800"], [1, "text-xs", "text-muted"], [1, "fa-solid", "fa-receipt"], [1, "fa-solid", "fa-users", "mr-1"]], template: function Counter_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "h1", 1);
      \u0275\u0275text(2, "Counter");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "section", 2)(4, "div", 3)(5, "p", 4);
      \u0275\u0275text(6, "New orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "p", 4);
      \u0275\u0275text(11, "Preparing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "p", 5);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 6)(15, "p", 4);
      \u0275\u0275text(16, "Tables in use");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p", 5);
      \u0275\u0275text(18);
      \u0275\u0275elementStart(19, "span", 7);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "div", 8)(22, "p", 9);
      \u0275\u0275text(23, "Today's sales");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "p", 10);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "currency");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(27, Counter_Conditional_27_Template, 3, 0, "section", 11);
      \u0275\u0275elementStart(28, "div", 12)(29, "button", 13);
      \u0275\u0275listener("click", function Counter_Template_button_click_29_listener() {
        return ctx.tab.set("orders");
      });
      \u0275\u0275element(30, "i", 14);
      \u0275\u0275text(31, "Orders ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "button", 13);
      \u0275\u0275listener("click", function Counter_Template_button_click_32_listener() {
        return ctx.tab.set("tables");
      });
      \u0275\u0275element(33, "i", 15);
      \u0275\u0275text(34, "Tables and bills ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(35, Counter_Conditional_35_Template, 35, 12)(36, Counter_Conditional_36_Template, 16, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "app-table-drawer", 16);
      \u0275\u0275listener("closed", function Counter_Template_app_table_drawer_closed_37_listener() {
        return ctx.selected.set(null);
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.orders.newOrders().length ? "ring-2 ring-marigold-500 bg-marigold-300/40" : "bg-white ring-1 ring-line");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.orders.newOrders().length);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.orders.cooking().length);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.occupied());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" / ", ctx.tableCount());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(26, 16, ctx.orders.todaySales(), "INR", "symbol-narrow", "1.0-0"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.orders.pendingAlerts().length ? 27 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.tab() === "orders" ? "bg-forest-900 text-white" : "bg-white text-ink ring-1 ring-line hover:bg-line/60");
      \u0275\u0275attribute("aria-selected", ctx.tab() === "orders");
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.tab() === "tables" ? "bg-forest-900 text-white" : "bg-white text-ink ring-1 ring-line hover:bg-line/60");
      \u0275\u0275attribute("aria-selected", ctx.tab() === "tables");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.tab() === "orders" ? 35 : 36);
      \u0275\u0275advance(2);
      \u0275\u0275property("table", ctx.selected());
    }
  }, dependencies: [OrderTicket, TableDrawer, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Counter, [{
    type: Component,
    args: [{ selector: "app-counter", imports: [CurrencyPipe, OrderTicket, TableDrawer], host: { class: "flex flex-1 flex-col" }, template: `<main class="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-16 pt-5 sm:px-6">
  <h1 class="sr-only">Counter</h1>

  <!-- numbers -->
  <section class="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Summary">
    <div class="rounded-2xl p-4" [class]="orders.newOrders().length ? 'ring-2 ring-marigold-500 bg-marigold-300/40' : 'bg-white ring-1 ring-line'">
      <p class="text-sm font-semibold text-muted">New orders</p>
      <p class="font-display text-3xl font-extrabold tabular-nums">{{ orders.newOrders().length }}</p>
    </div>
    <div class="rounded-2xl bg-white p-4 ring-1 ring-line">
      <p class="text-sm font-semibold text-muted">Preparing</p>
      <p class="font-display text-3xl font-extrabold tabular-nums">{{ orders.cooking().length }}</p>
    </div>
    <div class="rounded-2xl bg-white p-4 ring-1 ring-line">
      <p class="text-sm font-semibold text-muted">Tables in use</p>
      <p class="font-display text-3xl font-extrabold tabular-nums">{{ occupied() }}<span class="text-lg font-bold text-muted"> / {{ tableCount() }}</span></p>
    </div>
    <div class="rounded-2xl bg-forest-900 p-4 text-white">
      <p class="text-sm font-semibold text-white/65">Today's sales</p>
      <p class="font-display text-3xl font-extrabold tabular-nums text-marigold-400">{{ orders.todaySales() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</p>
    </div>
  </section>

  <!-- waiter and bill requests -->
  @if (orders.pendingAlerts().length) {
    <section class="mt-4 flex flex-wrap gap-2" aria-label="Requests from tables" aria-live="polite">
      @for (a of orders.pendingAlerts(); track a.id) {
        <div class="flex items-center gap-3 rounded-2xl bg-chili-500 py-2 pl-4 pr-2 text-white shadow">
          <i class="fa-solid" [class]="a.type === 'bill' ? 'fa-receipt' : 'fa-bell'"></i>
          <span class="text-sm font-bold">Table {{ a.table }}{{ a.guestName ? ' (' + a.guestName + ')' : '' }} {{ a.type === 'bill' ? 'wants the bill' : 'called a waiter' }}</span>
          <span class="text-xs text-white/75">{{ minutesAgo(a.at) }} min ago</span>
          @if (a.type === 'bill') {
            <button type="button" (click)="selected.set(a.table)" class="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-chili-600 hover:bg-marigold-300">Open bill</button>
          }
          <button type="button" (click)="orders.resolveAlert(a.id)" class="rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold hover:bg-white/30">Done</button>
        </div>
      }
    </section>
  }

  <!-- tabs -->
  <div class="mt-5 flex items-center gap-2" role="tablist" aria-label="Counter views">
    <button type="button" role="tab" [attr.aria-selected]="tab() === 'orders'" (click)="tab.set('orders')" class="h-11 rounded-full px-5 text-sm font-bold transition" [class]="tab() === 'orders' ? 'bg-forest-900 text-white' : 'bg-white text-ink ring-1 ring-line hover:bg-line/60'">
      <i class="fa-solid fa-list-check mr-1.5"></i>Orders
    </button>
    <button type="button" role="tab" [attr.aria-selected]="tab() === 'tables'" (click)="tab.set('tables')" class="h-11 rounded-full px-5 text-sm font-bold transition" [class]="tab() === 'tables' ? 'bg-forest-900 text-white' : 'bg-white text-ink ring-1 ring-line hover:bg-line/60'">
      <i class="fa-solid fa-chair mr-1.5"></i>Tables and bills
    </button>
  </div>

  @if (tab() === 'orders') {
  <div class="mt-3 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="How to arrange orders">
    <span class="font-semibold text-muted">Arrange</span>
    <button type="button" (click)="orders.grouped.set(true)" [attr.aria-pressed]="orders.grouped()" class="h-9 rounded-full px-4 font-bold transition" [class]="orders.grouped() ? 'bg-marigold-400 text-forest-950' : 'bg-white ring-1 ring-line'">By table and customer</button>
    <button type="button" (click)="orders.grouped.set(false)" [attr.aria-pressed]="!orders.grouped()" class="h-9 rounded-full px-4 font-bold transition" [class]="!orders.grouped() ? 'bg-marigold-400 text-forest-950' : 'bg-white ring-1 ring-line'">By time</button>
  </div>
    <div class="mt-4 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
      <!-- new -->
      <section aria-labelledby="col-new" class="rounded-[28px] bg-marigold-300/25 p-3 ring-1 ring-marigold-500/30">
        <h2 id="col-new" class="flex items-center justify-between px-2 pb-3 pt-1 font-display text-lg font-extrabold">
          New orders <span class="grid h-7 min-w-7 place-items-center rounded-full bg-marigold-500 px-2 text-sm text-forest-950">{{ orders.newOrders().length }}</span>
        </h2>
        <div class="space-y-3">
          @for (g of orders.groups(orders.newOrders()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="counter" /> }
        }
          @empty { <p class="rounded-2xl bg-white/70 px-4 py-10 text-center text-sm text-muted">No new orders. When a guest sends one, it shows up here with a sound.</p> }
        </div>
      </section>

      <!-- kitchen -->
      <section aria-labelledby="col-kitchen" class="rounded-[28px] bg-white p-3 ring-1 ring-line">
        <h2 id="col-kitchen" class="flex items-center justify-between px-2 pb-3 pt-1 font-display text-lg font-extrabold">
          Preparing <span class="grid h-7 min-w-7 place-items-center rounded-full bg-paper px-2 text-sm">{{ orders.cooking().length }}</span>
        </h2>
        <div class="space-y-3">
          @for (g of orders.groups(orders.cooking()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="counter" /> }
        }
          @if (!orders.cooking().length) { <p class="rounded-2xl bg-paper px-4 py-10 text-center text-sm text-muted">Nothing is being cooked right now.</p> }
        </div>
      </section>

      <!-- ready -->
      <section aria-labelledby="col-ready" class="rounded-[28px] bg-leaf/10 p-3 ring-1 ring-leaf/25 md:col-span-2 xl:col-span-1">
        <h2 id="col-ready" class="flex items-center justify-between px-2 pb-3 pt-1 font-display text-lg font-extrabold">
          Served <span class="grid h-7 min-w-7 place-items-center rounded-full bg-leaf px-2 text-sm text-white">{{ orders.served().length }}</span>
        </h2>
        <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
          @for (g of orders.groups(orders.served()); track g.key) {
          @if (g.label) { <p class="col-span-full flex items-center gap-2 px-1 pt-1 text-sm font-bold"><span class="rounded-full bg-forest-800 px-3 py-1 text-white">{{ g.label }}</span><span class="opacity-80"><i class="fa-solid fa-user mr-1 text-xs"></i>{{ g.sub }}</span></p> }
          @for (o of g.orders; track o.id) { <app-order-ticket [order]="o" mode="counter" /> }
        }
          @empty { <p class="rounded-2xl bg-white/70 px-4 py-10 text-center text-sm text-muted md:col-span-2 xl:col-span-1">Served orders that are not paid yet stay here.</p> }
        </div>
      </section>
    </div>
  } @else {
    <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      @for (t of orders.tables(); track t.number) {
        <li>
          <button type="button" (click)="selected.set(t.number)" class="flex h-full w-full flex-col items-start rounded-3xl border-2 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg" [class]="stateStyle[t.state]">
            <span class="flex w-full items-center justify-between">
              <span class="font-display text-3xl font-extrabold leading-none">{{ t.number }}</span>
              @if (t.state === 'bill') { <span class="ring grid h-7 w-7 place-items-center rounded-full bg-chili-500 text-xs text-white"><i class="fa-solid fa-receipt"></i></span> }
            </span>
            <span class="mt-3 text-sm font-bold">{{ stateLabel[t.state] }}</span>
            @if (t.guests.length) { <span class="text-xs font-semibold text-forest-800"><i class="fa-solid fa-users mr-1"></i>{{ t.guests.length }} {{ t.guests.length === 1 ? 'guest' : 'guests' }} \xB7 {{ t.seats }} seats</span> }
            <span class="text-xs text-muted">
              @if (t.state === 'free') { Tap to view } @else { {{ t.items }} {{ t.items === 1 ? 'item' : 'items' }} &middot; {{ t.total | currency: 'INR' : 'symbol-narrow' : '1.0-0' }} }
            </span>
          </button>
        </li>
      }
    </ul>
    <p class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
      <span><i class="fa-solid fa-square mr-1 text-line"></i>Free</span>
      <span><i class="fa-solid fa-square mr-1 text-marigold-500"></i>Eating</span>
      <span><i class="fa-solid fa-square mr-1 text-chili-500"></i>Wants the bill</span>
      <span><i class="fa-solid fa-square mr-1 text-leaf"></i>Paid, not cleared</span>
    </p>
  }
</main>

<app-table-drawer [table]="selected()" (closed)="selected.set(null)" />
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Counter, { className: "Counter", filePath: "src/app/features/staff/pages/counter/counter.ts", lineNumber: 16 });
})();
export {
  Counter
};
//# sourceMappingURL=chunk-4L2YLPSR.js.map
