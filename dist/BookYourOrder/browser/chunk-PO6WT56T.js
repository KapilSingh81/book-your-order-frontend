import {
  GuestService,
  OrderService,
  guestLabel
} from "./chunk-RULYDL4B.js";
import {
  CartService
} from "./chunk-RISJK3LQ.js";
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
  RouterLink,
  computed,
  effect,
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
  ɵɵinterpolate1,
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
  ɵɵtextInterpolate2
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/customer/pages/bill/bill.ts
var _forTrack0 = ($index, $item) => $item.id + $item.p;
var _forTrack1 = ($index, $item) => $item.id;
function Bill_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div");
    \u0275\u0275element(2, "img", 8);
    \u0275\u0275elementStart(3, "h2", 9);
    \u0275\u0275text(4, "There is nothing to pay yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Once you have sent an order to the counter, the bill builds up here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 11);
    \u0275\u0275text(8, "Browse the menu ");
    \u0275\u0275element(9, "i", 12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", ctx_r0.base() + "/menu");
  }
}
function Bill_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "PAID");
    \u0275\u0275elementEnd();
  }
}
function Bill_Conditional_12_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 38);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 39);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", l_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", l_r2.portion);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r2.qty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(9, 5, l_r2.price, "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(12, 10, l_r2.price * l_r2.qty, "INR", "symbol-narrow", "1.0-0"));
  }
}
function Bill_Conditional_12_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "dt");
    \u0275\u0275text(2, "Paid by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.methodLabel());
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1, "You are paying for everyone at the table.");
    \u0275\u0275elementEnd();
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Only your share. ", ctx_r0.otherUnpaid().length, " other ", ctx_r0.otherUnpaid().length === 1 ? "guest has" : "guests have", " their own bill.");
  }
}
function Bill_Conditional_12_Conditional_82_For_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 56);
  }
}
function Bill_Conditional_12_Conditional_82_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function Bill_Conditional_12_Conditional_82_For_7_Template_button_click_0_listener() {
      const m_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.method.set(m_r5.id));
    });
    \u0275\u0275elementStart(1, "span", 51);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52)(4, "span", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 54);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 55);
    \u0275\u0275conditionalCreate(9, Bill_Conditional_12_Conditional_82_For_7_Conditional_9_Template, 1, 0, "i", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.method() === m_r5.id ? "border-forest-900 bg-forest-900/5" : "border-line hover:border-forest-700/40");
    \u0275\u0275attribute("aria-checked", ctx_r0.method() === m_r5.id);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.method() === m_r5.id ? "bg-forest-900 text-white" : "bg-paper text-forest-700");
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("fa-solid ", m_r5.icon));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r5.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r5.hint);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.method() === m_r5.id ? "border-forest-900 bg-forest-900" : "border-line");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.method() === m_r5.id ? 9 : -1);
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 57);
    \u0275\u0275text(1, " Please wait ");
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" Pay ", \u0275\u0275pipeBind4(1, 1, ctx_r0.payable(), "INR", "symbol-narrow", "1.0-0"), " ");
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" Ask the counter to collect ", \u0275\u0275pipeBind4(1, 1, ctx_r0.payable(), "INR", "symbol-narrow", "1.0-0"), " ");
  }
}
function Bill_Conditional_12_Conditional_82_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function Bill_Conditional_12_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "h2", 41);
    \u0275\u0275text(2, "How would you like to pay?");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Bill_Conditional_12_Conditional_82_Conditional_3_Template, 2, 0, "p", 42)(4, Bill_Conditional_12_Conditional_82_Conditional_4_Template, 2, 2, "p", 42);
    \u0275\u0275elementStart(5, "div", 43);
    \u0275\u0275repeaterCreate(6, Bill_Conditional_12_Conditional_82_For_7_Template, 10, 13, "button", 44, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 45);
    \u0275\u0275listener("click", function Bill_Conditional_12_Conditional_82_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.pay());
    });
    \u0275\u0275conditionalCreate(9, Bill_Conditional_12_Conditional_82_Conditional_9_Template, 2, 0)(10, Bill_Conditional_12_Conditional_82_Conditional_10_Template, 2, 6)(11, Bill_Conditional_12_Conditional_82_Conditional_11_Template, 2, 6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, Bill_Conditional_12_Conditional_82_Conditional_12_Template, 2, 1, "p", 46);
    \u0275\u0275elementStart(13, "p", 47);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "a", 48);
    \u0275\u0275element(16, "i", 49);
    \u0275\u0275text(17, " Order something more first");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.scope() === "table" ? 3 : ctx_r0.otherUnpaid().length ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.methods());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.paying());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.paying() ? 9 : ctx_r0.selfPay() ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.error() ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.selfPay() ? "Your payment is recorded on this bill." : "The counter will bring the machine or collect cash, then your receipt appears here.");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.base() + "/menu");
  }
}
function Bill_Conditional_12_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "span", 58);
    \u0275\u0275element(2, "i", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 60);
    \u0275\u0275text(4, "Payment received");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 61);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 62)(8, "button", 63);
    \u0275\u0275listener("click", function Bill_Conditional_12_Conditional_83_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.print());
    });
    \u0275\u0275element(9, "i", 64);
    \u0275\u0275text(10, " Download or print the bill");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 65);
    \u0275\u0275text(12, "Back to home");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Thank you for dining at ", ctx_r0.hotel().name, ". We hope to see you again.");
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLink", ctx_r0.base());
  }
}
function Bill_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "article", 13);
    \u0275\u0275conditionalCreate(2, Bill_Conditional_12_Conditional_2_Template, 2, 0, "span", 14);
    \u0275\u0275elementStart(3, "div", 15);
    \u0275\u0275element(4, "img", 16);
    \u0275\u0275elementStart(5, "h2", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 18);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "dl", 19)(12, "div")(13, "dt", 20);
    \u0275\u0275text(14, "Bill no.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "dd", 21);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div")(18, "dt", 20);
    \u0275\u0275text(19, "Table");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd", 21);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div")(23, "dt", 20);
    \u0275\u0275text(24, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "dd", 21);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div")(29, "dt", 20);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dd", 21);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "table", 22)(34, "thead")(35, "tr", 23)(36, "th", 24);
    \u0275\u0275text(37, "Item");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "th", 25);
    \u0275\u0275text(39, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "th", 26);
    \u0275\u0275text(41, "Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "th", 27);
    \u0275\u0275text(43, "Amount");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "tbody", 28);
    \u0275\u0275repeaterCreate(45, Bill_Conditional_12_For_46_Template, 13, 15, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "dl", 29)(48, "div", 30)(49, "dt", 20);
    \u0275\u0275text(50, "Sub total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "dd", 31);
    \u0275\u0275text(52);
    \u0275\u0275pipe(53, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 30)(55, "dt", 20);
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "dd", 31);
    \u0275\u0275text(58);
    \u0275\u0275pipe(59, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 30)(61, "dt", 20);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "dd", 31);
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 30)(67, "dt", 20);
    \u0275\u0275text(68, "Round off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "dd", 31);
    \u0275\u0275text(70);
    \u0275\u0275pipe(71, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 32)(73, "dt");
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "dd", 31);
    \u0275\u0275text(76);
    \u0275\u0275pipe(77, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(78, Bill_Conditional_12_Conditional_78_Template, 5, 1, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "p", 34);
    \u0275\u0275text(80, "Thank you for dining with us.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "section", 35);
    \u0275\u0275conditionalCreate(82, Bill_Conditional_12_Conditional_82_Template, 18, 6)(83, Bill_Conditional_12_Conditional_83_Template, 13, 2, "div", 36);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.receipt() ? 2 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.hotel().name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.hotel().address);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.hotel().phone, " \xB7 GSTIN ", ctx_r0.hotel().gstin);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.billNo());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.cart.table());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(27, 20, ctx_r0.date(), "d MMM y, h:mm a"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.scope() === "mine" ? "Guest" : "Paid for");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.guestName());
    \u0275\u0275advance(13);
    \u0275\u0275repeater(ctx_r0.lines());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(53, 23, ctx_r0.totals().subtotal, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("CGST (", ctx_r0.hotel().taxRate * 50, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(59, 28, ctx_r0.half(), "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("SGST (", ctx_r0.hotel().taxRate * 50, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(65, 33, ctx_r0.half(), "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(71, 38, ctx_r0.roundOff(), "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.receipt() ? "Amount paid" : "Amount payable");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(77, 43, ctx_r0.payable(), "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.receipt() ? 78 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r0.receipt() ? 82 : 83);
  }
}
var Bill = class _Bill {
  orders = inject(OrderService);
  cart = inject(CartService);
  notify = inject(NotificationService);
  me = inject(GuestService);
  menu = inject(MenuService);
  base = this.menu.base;
  hotel = this.menu.hotel;
  label = guestLabel;
  /** My share, or the whole table (one person pays for everyone). */
  scope = signal("mine", ...ngDevMode ? [{ debugName: "scope" }] : (
    /* istanbul ignore next */
    []
  ));
  methods = this.menu.methods;
  method = signal("", ...ngDevMode ? [{ debugName: "method" }] : (
    /* istanbul ignore next */
    []
  ));
  paying = signal(false, ...ngDevMode ? [{ debugName: "paying" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Hotel ne customer payment ON kiya ho to phone se pay hota hai, warna counter ko bulana padta hai */
  selfPay = this.menu.customerPay;
  open = computed(() => this.scope() === "mine" ? this.orders.myBill() : this.orders.tableBill(), ...ngDevMode ? [{ debugName: "open" }] : (
    /* istanbul ignore next */
    []
  ));
  /** When nothing is left to pay, show the latest receipt instead. */
  receipt = computed(() => {
    if (this.open().lines.length)
      return null;
    const list = this.scope() === "mine" ? this.orders.myReceipts() : this.orders.receiptsOf(this.cart.table());
    return list.at(-1) ?? null;
  }, ...ngDevMode ? [{ debugName: "receipt" }] : (
    /* istanbul ignore next */
    []
  ));
  lines = computed(() => this.receipt()?.lines ?? this.open().lines, ...ngDevMode ? [{ debugName: "lines" }] : (
    /* istanbul ignore next */
    []
  ));
  totals = computed(() => this.receipt()?.totals ?? this.open().totals, ...ngDevMode ? [{ debugName: "totals" }] : (
    /* istanbul ignore next */
    []
  ));
  half = computed(() => this.totals().tax / 2, ...ngDevMode ? [{ debugName: "half" }] : (
    /* istanbul ignore next */
    []
  ));
  payable = computed(() => Math.round(this.totals().total), ...ngDevMode ? [{ debugName: "payable" }] : (
    /* istanbul ignore next */
    []
  ));
  roundOff = computed(() => this.payable() - this.totals().total, ...ngDevMode ? [{ debugName: "roundOff" }] : (
    /* istanbul ignore next */
    []
  ));
  billNo = computed(() => this.receipt()?.billNo ?? "Not issued yet", ...ngDevMode ? [{ debugName: "billNo" }] : (
    /* istanbul ignore next */
    []
  ));
  date = computed(() => this.receipt()?.paidAt ?? Date.now(), ...ngDevMode ? [{ debugName: "date" }] : (
    /* istanbul ignore next */
    []
  ));
  methodLabel = computed(() => this.receipt()?.methodName ?? this.methods().find((m) => m.id === this.method())?.label ?? "", ...ngDevMode ? [{ debugName: "methodLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  guestName = computed(() => {
    const r = this.receipt();
    if (r)
      return r.guestId ? r.guestName : "Whole table";
    return this.scope() === "mine" ? guestLabel(this.me.guest()) : "Whole table";
  }, ...ngDevMode ? [{ debugName: "guestName" }] : (
    /* istanbul ignore next */
    []
  ));
  otherUnpaid = computed(() => this.orders.tableGuests().filter((g) => g.id !== this.me.guest().id && g.total > 0), ...ngDevMode ? [{ debugName: "otherUnpaid" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      if (!this.method() && this.methods().length)
        this.method.set(this.methods()[0].id);
    });
  }
  async pay() {
    if (this.paying())
      return;
    this.paying.set(true);
    this.error.set("");
    try {
      if (this.selfPay()) {
        await this.orders.payAsGuest(this.method(), this.scope());
        this.notify.success("Payment received. Thank you for dining with us.", "Paid");
      } else {
        await this.orders.requestBill();
        this.notify.info("The counter is on the way to collect the payment.", "Bill requested");
      }
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.paying.set(false);
    }
  }
  print() {
    window.print();
  }
  static \u0275fac = function Bill_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Bill)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Bill, selectors: [["app-bill"]], decls: 13, vars: 9, consts: [[1, "mx-auto", "max-w-5xl", "px-4", "py-8", "sm:px-8", "lg:py-12"], [1, "print:hidden"], [1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1", "text-muted"], ["role", "tablist", "aria-label", "Bill for", 1, "mt-4", "inline-flex", "rounded-full", "bg-paper", "p-1", "ring-1", "ring-line"], ["type", "button", "role", "tab", 1, "rounded-full", "px-5", "py-2", "text-sm", "font-bold", "transition", 3, "click"], [1, "mt-10", "grid", "place-items-center", "rounded-[32px]", "border", "border-dashed", "border-line", "bg-white", "px-6", "py-20", "text-center"], [1, "mt-8", "grid", "items-start", "gap-8", "lg:grid-cols-[1.15fr_1fr]", "print:block"], ["src", "images/dishes/gajar-halwa.svg", "alt", "", 1, "mx-auto", "h-40", "w-40"], [1, "mt-4", "text-2xl", "font-extrabold"], [1, "mx-auto", "mt-1", "max-w-sm", "text-muted"], [1, "mt-6", "inline-flex", "h-12", "items-center", "gap-2", "rounded-full", "bg-marigold-400", "px-7", "font-display", "font-extrabold", "text-forest-950", "hover:bg-marigold-300", 3, "routerLink"], [1, "fa-solid", "fa-arrow-right", "text-xs"], ["aria-label", "Bill", 1, "relative", "overflow-hidden", "rounded-[28px]", "border", "border-line", "bg-white", "shadow-[0_24px_50px_-30px_rgba(12,53,48,.4)]", "print:border-0", "print:shadow-none"], [1, "pop", "pointer-events-none", "absolute", "left-5", "top-6", "z-10", "-rotate-12", "rounded-xl", "border-4", "border-leaf", "px-4", "py-1", "font-display", "text-3xl", "font-extrabold", "text-leaf/90", "print:static", "print:inline-block", "max-sm:left-3", "max-sm:top-4", "max-sm:text-2xl"], [1, "border-b", "border-dashed", "border-line", "px-6", "pb-5", "pt-7", "text-center"], ["src", "images/logo.svg", "alt", "", "width", "40", "height", "40", 1, "mx-auto", "h-10", "w-10"], [1, "mt-2", "font-display", "text-2xl", "font-extrabold"], [1, "text-sm", "text-muted"], [1, "grid", "grid-cols-2", "gap-x-4", "gap-y-2", "border-b", "border-dashed", "border-line", "px-6", "py-4", "text-sm"], [1, "text-muted"], [1, "font-semibold"], [1, "w-full", "text-sm"], [1, "text-left", "text-muted"], [1, "px-6", "py-3", "font-medium"], [1, "py-3", "text-center", "font-medium"], [1, "py-3", "text-right", "font-medium"], [1, "px-6", "py-3", "text-right", "font-medium"], [1, "divide-y", "divide-line"], [1, "space-y-1.5", "border-t", "border-dashed", "border-line", "px-6", "py-5", "text-sm"], [1, "flex", "justify-between"], [1, "tabular-nums"], [1, "flex", "items-center", "justify-between", "border-t", "border-line", "pt-3", "font-display", "text-xl", "font-extrabold"], [1, "flex", "justify-between", "text-muted"], [1, "border-t", "border-dashed", "border-line", "px-6", "py-4", "text-center", "text-xs", "text-muted"], ["aria-label", "Payment", 1, "print:hidden", "lg:sticky", "lg:top-24"], [1, "rounded-[28px]", "bg-forest-900", "p-8", "text-center", "text-white"], [1, "py-3", "text-center", "tabular-nums"], [1, "py-3", "text-right", "tabular-nums", "text-muted"], [1, "px-6", "py-3", "text-right", "font-semibold", "tabular-nums"], [1, "rounded-[28px]", "bg-white", "p-6", "ring-1", "ring-line"], [1, "font-display", "text-xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-muted"], ["role", "radiogroup", "aria-label", "Payment method", 1, "mt-4", "space-y-2.5"], ["type", "button", "role", "radio", 1, "flex", "w-full", "items-center", "gap-4", "rounded-2xl", "border-2", "px-4", "py-3.5", "text-left", "transition", 3, "class"], ["type", "button", 1, "mt-5", "flex", "h-14", "w-full", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "shadow-[0_8px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", "disabled:opacity-70", 3, "click", "disabled"], ["role", "alert", 1, "mt-3", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "text-chili-600"], [1, "mt-3", "text-center", "text-xs", "text-muted"], [1, "mt-4", "flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "font-semibold", "text-forest-800", "ring-1", "ring-line", "transition", "hover:bg-white", 3, "routerLink"], [1, "fa-solid", "fa-plus", "text-xs"], ["type", "button", "role", "radio", 1, "flex", "w-full", "items-center", "gap-4", "rounded-2xl", "border-2", "px-4", "py-3.5", "text-left", "transition", 3, "click"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-full"], [1, "flex-1"], [1, "block", "font-semibold"], [1, "block", "text-sm", "text-muted"], [1, "grid", "h-6", "w-6", "place-items-center", "rounded-full", "border-2"], [1, "fa-solid", "fa-check", "text-[10px]", "text-white"], [1, "fa-solid", "fa-circle-notch", "fa-spin"], [1, "pop", "mx-auto", "grid", "h-20", "w-20", "place-items-center", "rounded-full", "bg-marigold-400", "text-3xl", "text-forest-950"], [1, "fa-solid", "fa-check"], [1, "mt-5", "font-display", "text-2xl", "font-extrabold"], [1, "mx-auto", "mt-1", "max-w-xs", "text-white/70"], [1, "mt-6", "grid", "gap-2.5"], ["type", "button", 1, "inline-flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "font-extrabold", "text-forest-950", "hover:bg-marigold-300", 3, "click"], [1, "fa-solid", "fa-print"], [1, "inline-flex", "h-12", "items-center", "justify-center", "rounded-2xl", "font-semibold", "ring-1", "ring-white/30", "hover:bg-white/10", 3, "routerLink"]], template: function Bill_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
      \u0275\u0275listener("click", function Bill_Template_button_click_7_listener() {
        return ctx.scope.set("mine");
      });
      \u0275\u0275text(8, "My bill");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 5);
      \u0275\u0275listener("click", function Bill_Template_button_click_9_listener() {
        return ctx.scope.set("table");
      });
      \u0275\u0275text(10, "Whole table");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(11, Bill_Conditional_11_Template, 10, 1, "div", 6)(12, Bill_Conditional_12_Template, 84, 48, "div", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.receipt() ? "Your bill" : "Bill and payment");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.cart.table() ? "Table " + ctx.cart.table() + ". " : "", "Pay for yourself, or for the whole table.");
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.scope() === "mine" ? "bg-forest-900 text-white" : "text-muted");
      \u0275\u0275attribute("aria-selected", ctx.scope() === "mine");
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.scope() === "table" ? "bg-forest-900 text-white" : "text-muted");
      \u0275\u0275attribute("aria-selected", ctx.scope() === "table");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.lines().length === 0 ? 11 : 12);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Bill, [{
    type: Component,
    args: [{ selector: "app-bill", imports: [RouterLink, CurrencyPipe, DatePipe], template: `<div class="mx-auto max-w-5xl px-4 py-8 sm:px-8 lg:py-12">
  <div class="print:hidden">
    <h1 class="text-3xl font-extrabold sm:text-4xl">{{ receipt() ? 'Your bill' : 'Bill and payment' }}</h1>
    <p class="mt-1 text-muted">{{ cart.table() ? 'Table ' + cart.table() + '. ' : '' }}Pay for yourself, or for the whole table.</p>
    <div class="mt-4 inline-flex rounded-full bg-paper p-1 ring-1 ring-line" role="tablist" aria-label="Bill for">
      <button type="button" role="tab" [attr.aria-selected]="scope() === 'mine'" (click)="scope.set('mine')" class="rounded-full px-5 py-2 text-sm font-bold transition" [class]="scope() === 'mine' ? 'bg-forest-900 text-white' : 'text-muted'">My bill</button>
      <button type="button" role="tab" [attr.aria-selected]="scope() === 'table'" (click)="scope.set('table')" class="rounded-full px-5 py-2 text-sm font-bold transition" [class]="scope() === 'table' ? 'bg-forest-900 text-white' : 'text-muted'">Whole table</button>
    </div>
  </div>

  @if (lines().length === 0) {
    <div class="mt-10 grid place-items-center rounded-[32px] border border-dashed border-line bg-white px-6 py-20 text-center">
      <div>
        <img src="images/dishes/gajar-halwa.svg" alt="" class="mx-auto h-40 w-40" />
        <h2 class="mt-4 text-2xl font-extrabold">There is nothing to pay yet</h2>
        <p class="mx-auto mt-1 max-w-sm text-muted">Once you have sent an order to the counter, the bill builds up here.</p>
        <a [routerLink]="base() + '/menu'" class="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-marigold-400 px-7 font-display font-extrabold text-forest-950 hover:bg-marigold-300">Browse the menu <i class="fa-solid fa-arrow-right text-xs"></i></a>
      </div>
    </div>
  } @else {
    <div class="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] print:block">
      <!-- the bill -->
      <article class="relative overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_50px_-30px_rgba(12,53,48,.4)] print:border-0 print:shadow-none" aria-label="Bill">
        @if (receipt()) {
          <span class="pop pointer-events-none absolute left-5 top-6 z-10 -rotate-12 rounded-xl border-4 border-leaf px-4 py-1 font-display text-3xl font-extrabold text-leaf/90 print:static print:inline-block max-sm:left-3 max-sm:top-4 max-sm:text-2xl">PAID</span>
        }
        <div class="border-b border-dashed border-line px-6 pb-5 pt-7 text-center">
          <img src="images/logo.svg" alt="" class="mx-auto h-10 w-10" width="40" height="40" />
          <h2 class="mt-2 font-display text-2xl font-extrabold">{{ hotel().name }}</h2>
          <p class="text-sm text-muted">{{ hotel().address }}</p>
          <p class="text-sm text-muted">{{ hotel().phone }} &middot; GSTIN {{ hotel().gstin }}</p>
        </div>

        <dl class="grid grid-cols-2 gap-x-4 gap-y-2 border-b border-dashed border-line px-6 py-4 text-sm">
          <div><dt class="text-muted">Bill no.</dt><dd class="font-semibold">{{ billNo() }}</dd></div>
          <div><dt class="text-muted">Table</dt><dd class="font-semibold">{{ cart.table() }}</dd></div>
          <div><dt class="text-muted">Date</dt><dd class="font-semibold">{{ date() | date: 'd MMM y, h:mm a' }}</dd></div>
          <div><dt class="text-muted">{{ scope() === 'mine' ? 'Guest' : 'Paid for' }}</dt><dd class="font-semibold">{{ guestName() }}</dd></div>
        </dl>

        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-muted">
              <th class="px-6 py-3 font-medium">Item</th>
              <th class="py-3 text-center font-medium">Qty</th>
              <th class="py-3 text-right font-medium">Rate</th>
              <th class="px-6 py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            @for (l of lines(); track l.id + l.p) {
              <tr>
                <td class="px-6 py-3 font-medium">{{ l.name }} <span class="text-muted">\xB7 {{ l.portion }}</span></td>
                <td class="py-3 text-center tabular-nums">{{ l.qty }}</td>
                <td class="py-3 text-right tabular-nums text-muted">{{ l.price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</td>
                <td class="px-6 py-3 text-right font-semibold tabular-nums">{{ l.price * l.qty | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</td>
              </tr>
            }
          </tbody>
        </table>

        <dl class="space-y-1.5 border-t border-dashed border-line px-6 py-5 text-sm">
          <div class="flex justify-between"><dt class="text-muted">Sub total</dt><dd class="tabular-nums">{{ totals().subtotal | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">CGST ({{ hotel().taxRate * 50 }}%)</dt><dd class="tabular-nums">{{ half() | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">SGST ({{ hotel().taxRate * 50 }}%)</dt><dd class="tabular-nums">{{ half() | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">Round off</dt><dd class="tabular-nums">{{ roundOff() | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex items-center justify-between border-t border-line pt-3 font-display text-xl font-extrabold"><dt>{{ receipt() ? 'Amount paid' : 'Amount payable' }}</dt><dd class="tabular-nums">{{ payable() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</dd></div>
          @if (receipt()) { <div class="flex justify-between text-muted"><dt>Paid by</dt><dd>{{ methodLabel() }}</dd></div> }
        </dl>
        <p class="border-t border-dashed border-line px-6 py-4 text-center text-xs text-muted">Thank you for dining with us.</p>
      </article>

      <!-- payment -->
      <section class="print:hidden lg:sticky lg:top-24" aria-label="Payment">
        @if (!receipt()) {
          <div class="rounded-[28px] bg-white p-6 ring-1 ring-line">
            <h2 class="font-display text-xl font-extrabold">How would you like to pay?</h2>
            @if (scope() === 'table') {
              <p class="mt-1 text-sm text-muted">You are paying for everyone at the table.</p>
            } @else if (otherUnpaid().length) {
              <p class="mt-1 text-sm text-muted">Only your share. {{ otherUnpaid().length }} other {{ otherUnpaid().length === 1 ? 'guest has' : 'guests have' }} their own bill.</p>
            }
            <div class="mt-4 space-y-2.5" role="radiogroup" aria-label="Payment method">
              @for (m of methods(); track m.id) {
                <button
                  type="button"
                  role="radio"
                  [attr.aria-checked]="method() === m.id"
                  (click)="method.set(m.id)"
                  class="flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition"
                  [class]="method() === m.id ? 'border-forest-900 bg-forest-900/5' : 'border-line hover:border-forest-700/40'"
                >
                  <span class="grid h-11 w-11 place-items-center rounded-full" [class]="method() === m.id ? 'bg-forest-900 text-white' : 'bg-paper text-forest-700'"><i class="fa-solid {{ m.icon }}"></i></span>
                  <span class="flex-1"><span class="block font-semibold">{{ m.label }}</span><span class="block text-sm text-muted">{{ m.hint }}</span></span>
                  <span class="grid h-6 w-6 place-items-center rounded-full border-2" [class]="method() === m.id ? 'border-forest-900 bg-forest-900' : 'border-line'">
                    @if (method() === m.id) { <i class="fa-solid fa-check text-[10px] text-white"></i> }
                  </span>
                </button>
              }
            </div>
            <button type="button" (click)="pay()" [disabled]="paying()" class="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 shadow-[0_8px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none disabled:opacity-70">
              @if (paying()) { <i class="fa-solid fa-circle-notch fa-spin"></i> Please wait } @else if (selfPay()) { Pay {{ payable() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }} } @else { Ask the counter to collect {{ payable() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }} }
            </button>
            @if (error()) { <p class="mt-3 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm text-chili-600" role="alert">{{ error() }}</p> }
            <p class="mt-3 text-center text-xs text-muted">{{ selfPay() ? 'Your payment is recorded on this bill.' : 'The counter will bring the machine or collect cash, then your receipt appears here.' }}</p>
          </div>
          <a [routerLink]="base() + '/menu'" class="mt-4 flex h-12 items-center justify-center gap-2 rounded-2xl font-semibold text-forest-800 ring-1 ring-line transition hover:bg-white"><i class="fa-solid fa-plus text-xs"></i> Order something more first</a>
        } @else {
          <div class="rounded-[28px] bg-forest-900 p-8 text-center text-white">
            <span class="pop mx-auto grid h-20 w-20 place-items-center rounded-full bg-marigold-400 text-3xl text-forest-950"><i class="fa-solid fa-check"></i></span>
            <h2 class="mt-5 font-display text-2xl font-extrabold">Payment received</h2>
            <p class="mx-auto mt-1 max-w-xs text-white/70">Thank you for dining at {{ hotel().name }}. We hope to see you again.</p>
            <div class="mt-6 grid gap-2.5">
              <button type="button" (click)="print()" class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display font-extrabold text-forest-950 hover:bg-marigold-300"><i class="fa-solid fa-print"></i> Download or print the bill</button>
              <a [routerLink]="base()" class="inline-flex h-12 items-center justify-center rounded-2xl font-semibold ring-1 ring-white/30 hover:bg-white/10">Back to home</a>
            </div>
          </div>
        }
      </section>
    </div>
  }
</div>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Bill, { className: "Bill", filePath: "src/app/features/customer/pages/bill/bill.ts", lineNumber: 15 });
})();
export {
  Bill
};
//# sourceMappingURL=chunk-PO6WT56T.js.map
