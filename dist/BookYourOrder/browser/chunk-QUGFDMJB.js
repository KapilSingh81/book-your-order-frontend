import {
  GuestService,
  OrderService,
  STAGES,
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
  Router,
  RouterLink,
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
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/customer/pages/orders/orders.ts
var _forTrack0 = ($index, $item) => $item.rid;
var _forTrack1 = ($index, $item) => $item.pk;
var _forTrack2 = ($index, $item) => $item.id;
var _forTrack3 = ($index, $item) => $item.key;
var _forTrack4 = ($index, $item) => $item.id + $item.p;
function Orders_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.orders.syncError());
  }
}
function Orders_For_12_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "b", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", l_r3.qty, " \xD7");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r3.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", l_r3.portion);
  }
}
function Orders_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "p", 12);
    \u0275\u0275element(2, "i", 13);
    \u0275\u0275text(3, " Not sent yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 14);
    \u0275\u0275text(5, "Saved on your phone. We keep trying and it goes to the hotel as soon as the connection is back.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 15);
    \u0275\u0275repeaterCreate(7, Orders_For_12_For_8_Template, 6, 3, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 16)(10, "button", 17);
    \u0275\u0275listener("click", function Orders_For_12_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.orders.flush());
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 18);
    \u0275\u0275listener("click", function Orders_For_12_Template_button_click_12_listener() {
      const p_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.orders.discardPending(p_r4.rid));
    });
    \u0275\u0275text(13, "Discard");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275repeater(p_r4.lines);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.orders.flushing());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.orders.flushing() ? "Sending..." : "Send now");
  }
}
function Orders_For_14_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", l_r6.qty, " \xD7 ", l_r6.name, " \xB7 ", l_r6.portion);
  }
}
function Orders_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 8)(1, "p", 21);
    \u0275\u0275element(2, "i", 22);
    \u0275\u0275text(3, "This order was not placed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 24);
    \u0275\u0275repeaterCreate(7, Orders_For_14_For_8_Template, 2, 3, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 25);
    \u0275\u0275listener("click", function Orders_For_14_Template_button_click_9_listener() {
      const f_r7 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.orders.dismissFailed(f_r7.rid));
    });
    \u0275\u0275text(10, "OK");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r7 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(f_r7.message);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(f_r7.lines);
  }
}
function Orders_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 9)(1, "p", 21);
    \u0275\u0275element(2, "i", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", o_r8.id, " was cancelled by the hotel");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(o_r8.voidReason || "Please ask the staff if you have questions.");
  }
}
function Orders_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div");
    \u0275\u0275element(2, "img", 27);
    \u0275\u0275elementStart(3, "h2", 28);
    \u0275\u0275text(4, "No orders at this table yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 29);
    \u0275\u0275text(6, "Orders you send to the counter appear here with live progress.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 30);
    \u0275\u0275text(8, "Browse the menu ");
    \u0275\u0275element(9, "i", 31);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", ctx_r0.base() + "/menu");
  }
}
function Orders_Conditional_18_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1, "You have not ordered anything yet. Tap ");
    \u0275\u0275elementStart(2, "b");
    \u0275\u0275text(3, "Order more");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to start.");
    \u0275\u0275elementEnd();
  }
}
function Orders_Conditional_18_For_9_For_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 71);
  }
}
function Orders_Conditional_18_For_9_For_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const s_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(\u0275\u0275interpolate1("fa-solid ", s_r10.icon, " text-xs"));
  }
}
function Orders_Conditional_18_For_9_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 62)(1, "span", 70);
    \u0275\u0275conditionalCreate(2, Orders_Conditional_18_For_9_For_18_Conditional_2_Template, 1, 0, "i", 71)(3, Orders_Conditional_18_For_9_For_18_Conditional_3_Template, 1, 3, "i", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 73);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r10 = ctx.$implicit;
    const \u0275$index_155_r11 = ctx.$index;
    const o_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275$index_155_r11 < ctx_r0.idx(o_r12) ? "border-forest-800 bg-forest-800 text-white" : \u0275$index_155_r11 === ctx_r0.idx(o_r12) ? "ring border-marigold-500 bg-marigold-400 text-forest-950" : "border-line bg-white text-muted/60");
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_155_r11 < ctx_r0.idx(o_r12) ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275$index_155_r11 <= ctx_r0.idx(o_r12) ? "text-ink" : "text-muted/70");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r10.label);
  }
}
function Orders_Conditional_18_For_9_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const o_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" Ready in about ", ctx_r0.orders.minutesLeft(o_r12), " min. ");
  }
}
function Orders_Conditional_18_For_9_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 75);
    \u0275\u0275text(2, "The hotel has received your order.");
    \u0275\u0275elementEnd();
  }
}
function Orders_Conditional_18_For_9_Conditional_23_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 78);
    \u0275\u0275listener("click", function Orders_Conditional_18_For_9_Conditional_23_Conditional_2_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.callWaiter());
    });
    \u0275\u0275text(1, "Taking long? Call a waiter");
    \u0275\u0275elementEnd();
  }
}
function Orders_Conditional_18_For_9_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 76);
    \u0275\u0275text(2, "Sent. Waiting for the counter to see it.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Orders_Conditional_18_For_9_Conditional_23_Conditional_2_Conditional_3_Template, 2, 0, "button", 77);
  }
  if (rf & 2) {
    const o_r12 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.slow(o_r12) ? 3 : -1);
  }
}
function Orders_Conditional_18_For_9_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275conditionalCreate(1, Orders_Conditional_18_For_9_Conditional_23_Conditional_1_Template, 3, 0, "span")(2, Orders_Conditional_18_For_9_Conditional_23_Conditional_2_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(o_r12.seen ? "text-leaf" : ctx_r0.slow(o_r12) ? "text-chili-600" : "text-muted");
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r12.seen ? 1 : 2);
  }
}
function Orders_Conditional_18_For_9_For_26_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 86);
    \u0275\u0275listener("click", function Orders_Conditional_18_For_9_For_26_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const l_r15 = \u0275\u0275nextContext().$implicit;
      const o_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.more(o_r12, l_r15.id, l_r15.p));
    });
    \u0275\u0275element(1, "i", 87);
    \u0275\u0275text(2, " More");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", "Order more " + l_r15.name);
  }
}
function Orders_Conditional_18_For_9_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 67)(1, "span", 79);
    \u0275\u0275element(2, "span", 80);
    \u0275\u0275elementStart(3, "span", 81)(4, "span", 82);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 20);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 83)(10, "span", 84);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, Orders_Conditional_18_For_9_For_26_Conditional_13_Template, 3, 1, "button", 85);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r15 = ctx.$implicit;
    const o_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(l_r15.veg ? "bg-leaf" : "bg-red-700");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", l_r15.qty, " \xD7");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r15.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", l_r15.portion);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(12, 7, l_r15.price * l_r15.qty, "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isMine(o_r12) ? 13 : -1);
  }
}
function Orders_Conditional_18_For_9_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 68)(1, "span", 88);
    \u0275\u0275text(2, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", o_r12.note);
  }
}
function Orders_Conditional_18_For_9_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "button", 89);
    \u0275\u0275listener("click", function Orders_Conditional_18_For_9_Conditional_28_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r16);
      const o_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.again(o_r12));
    });
    \u0275\u0275element(2, "i", 90);
    \u0275\u0275text(3, " Order this again");
    \u0275\u0275elementEnd()();
  }
}
function Orders_Conditional_18_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 37)(1, "header", 52)(2, "div")(3, "h2", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "span", 54);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 55);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 56);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 57)(13, "div", 58);
    \u0275\u0275element(14, "div", 59)(15, "div", 60);
    \u0275\u0275elementStart(16, "ol", 61);
    \u0275\u0275repeaterCreate(17, Orders_Conditional_18_For_9_For_18_Template, 6, 6, "li", 62, _forTrack3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "p", 63);
    \u0275\u0275element(20, "i", 64);
    \u0275\u0275text(21);
    \u0275\u0275conditionalCreate(22, Orders_Conditional_18_For_9_Conditional_22_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, Orders_Conditional_18_For_9_Conditional_23_Template, 3, 3, "p", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "ul", 66);
    \u0275\u0275repeaterCreate(25, Orders_Conditional_18_For_9_For_26_Template, 14, 12, "li", 67, _forTrack4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, Orders_Conditional_18_For_9_Conditional_27_Template, 4, 1, "p", 68);
    \u0275\u0275conditionalCreate(28, Orders_Conditional_18_For_9_Conditional_28_Template, 4, 0, "div", 69);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r12 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", o_r12.id, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", ctx_r0.isMine(o_r12) ? "You" : ctx_r0.label(o_r12.guest), "", o_r12.guest.seat && o_r12.guest.name ? " \xB7 Seat " + o_r12.guest.seat : "", " \xB7 Order ", o_r12.round);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("Sent at ", \u0275\u0275pipeBind2(9, 17, o_r12.createdAt, "h:mm a"), " \xB7 ", ctx_r0.qtyOf(o_r12), " ", ctx_r0.qtyOf(o_r12) === 1 ? "item" : "items");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.pillClass[ctx_r0.orders.statusOf(o_r12)]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.stages[ctx_r0.idx(o_r12)].label);
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", ctx_r0.progress(o_r12) * 0.666 + "%");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.stages);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r0.stages[ctx_r0.idx(o_r12)].hint, ". ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.idx(o_r12) < 2 && ctx_r0.orders.minutesLeft(o_r12) > 0 ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r12.status === "placed" ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(o_r12.lines);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r12.note ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isMine(o_r12) ? 28 : -1);
  }
}
function Orders_Conditional_18_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275element(1, "i", 91);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.orders.tableGuests().length, " guests at this table. Table total ", \u0275\u0275pipeBind4(3, 2, ctx_r0.orders.tableBill().totals.total, "INR", "symbol-narrow", "1.0-0"), ".");
  }
}
function Orders_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "button", 33);
    \u0275\u0275listener("click", function Orders_Conditional_18_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scope.set("mine"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 33);
    \u0275\u0275listener("click", function Orders_Conditional_18_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scope.set("table"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 34)(6, "div", 35);
    \u0275\u0275conditionalCreate(7, Orders_Conditional_18_Conditional_7_Template, 5, 0, "p", 36);
    \u0275\u0275repeaterCreate(8, Orders_Conditional_18_For_9_Template, 29, 20, "article", 37, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "aside", 38)(11, "h2", 39);
    \u0275\u0275text(12, "My bill");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 40);
    \u0275\u0275text(14, "Your share. Others at the table have their own, or the table can pay together.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "dl", 41)(16, "div", 42)(17, "dt", 43);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "dd", 19);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 42)(23, "dt", 43);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "dd", 19);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 44)(29, "dt");
    \u0275\u0275text(30, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dd", 45);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(34, Orders_Conditional_18_Conditional_34_Template, 4, 7, "p", 46);
    \u0275\u0275elementStart(35, "div", 47)(36, "a", 48);
    \u0275\u0275element(37, "i", 49);
    \u0275\u0275text(38, " Order more");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 50);
    \u0275\u0275listener("click", function Orders_Conditional_18_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.requestBill());
    });
    \u0275\u0275element(40, "i", 51);
    \u0275\u0275text(41, " Get the bill");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.scope() === "mine" ? "bg-forest-900 text-white" : "text-muted");
    \u0275\u0275attribute("aria-selected", ctx_r0.scope() === "mine");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("My orders (", ctx_r0.orders.myOrders().length, ")");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.scope() === "table" ? "bg-forest-900 text-white" : "text-muted");
    \u0275\u0275attribute("aria-selected", ctx_r0.scope() === "table");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Everyone at the table (", ctx_r0.orders.tableOrders().length, ")");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.list().length === 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.list());
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("", ctx_r0.orders.myItemCount(), " items");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(21, 16, ctx_r0.orders.myBill().totals.subtotal, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("GST (", ctx_r0.hotel().taxRate * 100, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(27, 21, ctx_r0.orders.myBill().totals.tax, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(33, 26, ctx_r0.orders.myBill().totals.total, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.orders.tableGuests().length > 1 ? 34 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", ctx_r0.base() + "/menu");
  }
}
var Orders = class _Orders {
  orders = inject(OrderService);
  cart = inject(CartService);
  router = inject(Router);
  notify = inject(NotificationService);
  me = inject(GuestService);
  menu = inject(MenuService);
  base = this.menu.base;
  hotel = this.menu.hotel;
  scope = signal("mine", ...ngDevMode ? [{ debugName: "scope" }] : (
    /* istanbul ignore next */
    []
  ));
  label = guestLabel;
  list = computed(() => this.scope() === "mine" ? this.orders.myOrders() : this.orders.tableOrders(), ...ngDevMode ? [{ debugName: "list" }] : (
    /* istanbul ignore next */
    []
  ));
  stages = STAGES;
  pillClass = {
    placed: "bg-paper text-muted",
    preparing: "bg-marigold-300/50 text-marigold-600",
    served: "bg-forest-900 text-white"
  };
  waitedMin(o) {
    return Math.max(0, Math.floor((this.orders.clock() - o.createdAt) / 6e4));
  }
  /** Order bheja par hotel ki screen par abhi nahi dikha, kaafi der ho gayi */
  slow(o) {
    return o.status === "placed" && !o.seen && this.waitedMin(o) >= 2;
  }
  idx(o) {
    return this.orders.stageIndex(o);
  }
  progress(o) {
    return this.idx(o) / (STAGES.length - 1) * 100;
  }
  qtyOf(o) {
    return o.lines.reduce((n, l) => n + l.qty, 0);
  }
  isMine(o) {
    return o.guest.id === this.me.guest().id;
  }
  /** One more of a single line, e.g. 6 more roti, without re-ordering everything. */
  more(o, id, p) {
    this.cart.add(id, p);
    this.cart.open();
  }
  again(o) {
    this.orders.reorder(o);
    this.cart.open();
  }
  async callWaiter() {
    try {
      await this.orders.callWaiter();
      this.notify.info(`A waiter is on the way to Table ${this.cart.table()}.`, "Waiter called");
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  async requestBill() {
    try {
      await this.orders.requestBill();
      this.notify.info("The counter knows you are ready to pay.", "Bill requested");
    } catch (e) {
      this.notify.error(e.message);
      return;
    }
    this.router.navigate([this.base(), "bill"]);
  }
  static \u0275fac = function Orders_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Orders)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Orders, selectors: [["app-orders"]], decls: 19, vars: 3, consts: [[1, "mx-auto", "max-w-7xl", "px-4", "py-8", "sm:px-8", "lg:py-12"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-4"], [1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1", "text-muted"], ["type", "button", 1, "inline-flex", "h-11", "items-center", "gap-2", "rounded-full", "border-2", "border-forest-900", "px-5", "text-sm", "font-bold", "text-forest-900", "transition", "hover:bg-forest-900", "hover:text-white", 3, "click"], [1, "fa-solid", "fa-bell"], ["role", "alert", 1, "mt-5", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "text-chili-600"], ["role", "alert", 1, "mt-5", "rounded-[24px]", "border-2", "border-dashed", "border-chili-500/60", "bg-chili-500/5", "p-4"], ["role", "alert", 1, "mt-5", "rounded-[24px]", "bg-chili-500/10", "p-4", "text-sm"], [1, "mt-5", "rounded-[24px]", "border", "border-line", "bg-white", "p-4", "text-sm", "opacity-80"], [1, "mt-10", "grid", "place-items-center", "rounded-[32px]", "border", "border-dashed", "border-line", "bg-white", "px-6", "py-20", "text-center"], [1, "fa-solid", "fa-triangle-exclamation", "mr-1.5"], [1, "flex", "items-center", "gap-2", "font-display", "font-extrabold", "text-chili-600"], [1, "fa-solid", "fa-cloud-arrow-up"], [1, "mt-1", "text-sm", "text-ink/80"], [1, "mt-2", "text-sm"], [1, "mt-3", "flex", "gap-2"], ["type", "button", 1, "h-10", "flex-1", "rounded-xl", "bg-forest-900", "text-sm", "font-bold", "text-white", "disabled:opacity-60", 3, "click", "disabled"], ["type", "button", 1, "h-10", "rounded-xl", "px-4", "text-sm", "font-bold", "text-chili-600", "ring-1", "ring-chili-500/40", 3, "click"], [1, "tabular-nums"], [1, "text-muted"], [1, "font-bold", "text-chili-600"], [1, "fa-solid", "fa-circle-exclamation", "mr-1.5"], [1, "mt-1"], [1, "mt-2"], ["type", "button", 1, "mt-3", "h-9", "rounded-xl", "px-4", "text-sm", "font-bold", "ring-1", "ring-chili-500/40", 3, "click"], [1, "fa-solid", "fa-ban", "mr-1.5"], ["src", "images/dishes/paneer-butter-masala.svg", "alt", "", 1, "mx-auto", "h-40", "w-40"], [1, "mt-4", "text-2xl", "font-extrabold"], [1, "mx-auto", "mt-1", "max-w-sm", "text-muted"], [1, "mt-6", "inline-flex", "h-12", "items-center", "gap-2", "rounded-full", "bg-marigold-400", "px-7", "font-display", "font-extrabold", "text-forest-950", "hover:bg-marigold-300", 3, "routerLink"], [1, "fa-solid", "fa-arrow-right", "text-xs"], ["role", "tablist", "aria-label", "Which orders", 1, "mt-6", "inline-flex", "rounded-full", "bg-paper", "p-1", "ring-1", "ring-line"], ["type", "button", "role", "tab", 1, "rounded-full", "px-5", "py-2", "text-sm", "font-bold", "transition", 3, "click"], [1, "mt-5", "grid", "items-start", "gap-6", "lg:grid-cols-[1fr_370px]"], [1, "space-y-5"], [1, "rounded-2xl", "border", "border-dashed", "border-line", "bg-white", "px-5", "py-8", "text-center", "text-muted"], [1, "overflow-hidden", "rounded-[28px]", "border", "border-line", "bg-white"], [1, "rounded-[28px]", "bg-forest-900", "p-6", "text-white", "lg:sticky", "lg:top-24"], [1, "font-display", "text-xl", "font-extrabold"], [1, "text-sm", "text-white/65"], [1, "mt-5", "space-y-2", "text-sm"], [1, "flex", "justify-between"], [1, "text-white/70"], [1, "flex", "justify-between", "border-t", "border-dashed", "border-white/25", "pt-3", "font-display", "text-xl", "font-extrabold"], [1, "tabular-nums", "text-marigold-400"], [1, "mt-4", "rounded-xl", "bg-white/10", "px-3", "py-2", "text-xs", "text-white/80"], [1, "mt-6", "grid", "gap-2.5"], [1, "inline-flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "font-semibold", "ring-1", "ring-white/30", "transition", "hover:bg-white/10", 3, "routerLink"], [1, "fa-solid", "fa-plus", "text-xs"], ["type", "button", 1, "inline-flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "font-extrabold", "text-forest-950", "transition", "hover:bg-marigold-300", 3, "click"], [1, "fa-solid", "fa-receipt"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-b", "border-line", "px-5", "py-4", "sm:px-6"], [1, "font-display", "text-lg", "font-extrabold"], [1, "ml-1", "rounded-full", "bg-paper", "px-2.5", "py-0.5", "align-middle", "text-xs", "font-bold", "text-forest-800"], [1, "text-sm", "text-muted"], [1, "rounded-full", "px-4", "py-1.5", "text-sm", "font-bold"], [1, "px-5", "pb-2", "pt-6", "sm:px-8"], [1, "relative"], [1, "absolute", "left-[16.7%]", "right-[16.7%]", "top-[18px]", "h-1", "rounded-full", "bg-line"], [1, "absolute", "left-[16.7%]", "top-[18px]", "h-1", "rounded-full", "bg-forest-800", "transition-[width]", "duration-700"], [1, "relative", "grid", "grid-cols-3"], [1, "flex", "flex-col", "items-center", "text-center"], ["aria-live", "polite", 1, "mt-5", "rounded-2xl", "bg-paper", "px-4", "py-3", "text-sm", "text-forest-800"], [1, "fa-solid", "fa-circle-info", "mr-1.5"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-2", "text-sm", 3, "class"], [1, "divide-y", "divide-line", "px-5", "py-3", "sm:px-8"], [1, "flex", "items-center", "justify-between", "gap-3", "py-2.5", "text-sm"], [1, "mx-5", "mb-4", "rounded-2xl", "bg-marigold-300/30", "px-4", "py-3", "text-sm", "sm:mx-8"], [1, "border-t", "border-line", "px-5", "py-3", "sm:px-8"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "border-2", "text-sm", "transition", "duration-500"], [1, "fa-solid", "fa-check", "text-xs"], [3, "class"], [1, "mt-2", "text-[11px]", "font-semibold", "leading-tight", "sm:text-sm"], [1, "mt-2", "flex", "flex-wrap", "items-center", "gap-2", "text-sm"], [1, "fa-solid", "fa-check-double", "mr-1.5"], [1, "fa-solid", "fa-paper-plane", "mr-1.5"], ["type", "button", 1, "h-8", "rounded-full", "bg-chili-500", "px-3", "text-xs", "font-bold", "text-white"], ["type", "button", 1, "h-8", "rounded-full", "bg-chili-500", "px-3", "text-xs", "font-bold", "text-white", 3, "click"], [1, "flex", "min-w-0", "items-center", "gap-2.5"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full"], [1, "truncate"], [1, "font-bold", "tabular-nums"], [1, "flex", "items-center", "gap-2"], [1, "tabular-nums", "text-muted"], ["type", "button", 1, "inline-flex", "h-8", "items-center", "gap-1", "rounded-full", "border", "border-line", "px-3", "text-xs", "font-bold", "text-forest-800", "transition", "hover:border-forest-700", "hover:bg-paper"], ["type", "button", 1, "inline-flex", "h-8", "items-center", "gap-1", "rounded-full", "border", "border-line", "px-3", "text-xs", "font-bold", "text-forest-800", "transition", "hover:border-forest-700", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-plus", "text-[10px]"], [1, "font-semibold"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "gap-2", "rounded-full", "px-4", "text-sm", "font-bold", "text-forest-800", "ring-1", "ring-line", "transition", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-rotate-right", "text-xs"], [1, "fa-solid", "fa-users", "mr-1.5"]], template: function Orders_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "My orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275listener("click", function Orders_Template_button_click_7_listener() {
        return ctx.callWaiter();
      });
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275text(9, " Call a waiter ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(10, Orders_Conditional_10_Template, 3, 1, "p", 6);
      \u0275\u0275repeaterCreate(11, Orders_For_12_Template, 14, 2, "section", 7, _forTrack0);
      \u0275\u0275repeaterCreate(13, Orders_For_14_Template, 11, 1, "section", 8, _forTrack0);
      \u0275\u0275repeaterCreate(15, Orders_For_16_Template, 6, 2, "section", 9, _forTrack1);
      \u0275\u0275conditionalCreate(17, Orders_Conditional_17_Template, 10, 1, "div", 10)(18, Orders_Conditional_18_Template, 42, 31);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("", ctx.cart.table() ? "Table " + ctx.cart.table() + ". " : "", "This page updates by itself as the kitchen works.");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.orders.syncError() ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.orders.outbox());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.orders.failed());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.orders.myVoided());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.orders.tableOrders().length === 0 && ctx.orders.outbox().length === 0 ? 17 : 18);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Orders, [{
    type: Component,
    args: [{ selector: "app-orders", imports: [RouterLink, CurrencyPipe, DatePipe], template: `<div class="mx-auto max-w-7xl px-4 py-8 sm:px-8 lg:py-12">
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-3xl font-extrabold sm:text-4xl">My orders</h1>
      <p class="mt-1 text-muted">{{ cart.table() ? 'Table ' + cart.table() + '. ' : '' }}This page updates by itself as the kitchen works.</p>
    </div>
    <button type="button" (click)="callWaiter()" class="inline-flex h-11 items-center gap-2 rounded-full border-2 border-forest-900 px-5 text-sm font-bold text-forest-900 transition hover:bg-forest-900 hover:text-white">
      <i class="fa-solid fa-bell"></i> Call a waiter
    </button>
  </div>

  @if (orders.syncError()) {
    <p class="mt-5 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm text-chili-600" role="alert"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>{{ orders.syncError() }}</p>
  }

  @for (p of orders.outbox(); track p.rid) {
    <section class="mt-5 rounded-[24px] border-2 border-dashed border-chili-500/60 bg-chili-500/5 p-4" role="alert">
      <p class="flex items-center gap-2 font-display font-extrabold text-chili-600"><i class="fa-solid fa-cloud-arrow-up"></i> Not sent yet</p>
      <p class="mt-1 text-sm text-ink/80">Saved on your phone. We keep trying and it goes to the hotel as soon as the connection is back.</p>
      <ul class="mt-2 text-sm">
        @for (l of p.lines; track $index) { <li><b class="tabular-nums">{{ l.qty }} &times;</b> {{ l.name }} <span class="text-muted">\xB7 {{ l.portion }}</span></li> }
      </ul>
      <div class="mt-3 flex gap-2">
        <button type="button" (click)="orders.flush()" [disabled]="orders.flushing()" class="h-10 flex-1 rounded-xl bg-forest-900 text-sm font-bold text-white disabled:opacity-60">{{ orders.flushing() ? 'Sending...' : 'Send now' }}</button>
        <button type="button" (click)="orders.discardPending(p.rid)" class="h-10 rounded-xl px-4 text-sm font-bold text-chili-600 ring-1 ring-chili-500/40">Discard</button>
      </div>
    </section>
  }
  @for (f of orders.failed(); track f.rid) {
    <section class="mt-5 rounded-[24px] bg-chili-500/10 p-4 text-sm" role="alert">
      <p class="font-bold text-chili-600"><i class="fa-solid fa-circle-exclamation mr-1.5"></i>This order was not placed</p>
      <p class="mt-1">{{ f.message }}</p>
      <ul class="mt-2">@for (l of f.lines; track $index) { <li>{{ l.qty }} &times; {{ l.name }} \xB7 {{ l.portion }}</li> }</ul>
      <button type="button" (click)="orders.dismissFailed(f.rid)" class="mt-3 h-9 rounded-xl px-4 text-sm font-bold ring-1 ring-chili-500/40">OK</button>
    </section>
  }
  @for (o of orders.myVoided(); track o.pk) {
    <section class="mt-5 rounded-[24px] border border-line bg-white p-4 text-sm opacity-80">
      <p class="font-bold text-chili-600"><i class="fa-solid fa-ban mr-1.5"></i>{{ o.id }} was cancelled by the hotel</p>
      <p class="mt-1 text-muted">{{ o.voidReason || 'Please ask the staff if you have questions.' }}</p>
    </section>
  }

  @if (orders.tableOrders().length === 0 && orders.outbox().length === 0) {
    <div class="mt-10 grid place-items-center rounded-[32px] border border-dashed border-line bg-white px-6 py-20 text-center">
      <div>
        <img src="images/dishes/paneer-butter-masala.svg" alt="" class="mx-auto h-40 w-40" />
        <h2 class="mt-4 text-2xl font-extrabold">No orders at this table yet</h2>
        <p class="mx-auto mt-1 max-w-sm text-muted">Orders you send to the counter appear here with live progress.</p>
        <a [routerLink]="base() + '/menu'" class="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-marigold-400 px-7 font-display font-extrabold text-forest-950 hover:bg-marigold-300">Browse the menu <i class="fa-solid fa-arrow-right text-xs"></i></a>
      </div>
    </div>
  } @else {
    <div class="mt-6 inline-flex rounded-full bg-paper p-1 ring-1 ring-line" role="tablist" aria-label="Which orders">
      <button type="button" role="tab" [attr.aria-selected]="scope() === 'mine'" (click)="scope.set('mine')" class="rounded-full px-5 py-2 text-sm font-bold transition" [class]="scope() === 'mine' ? 'bg-forest-900 text-white' : 'text-muted'">My orders ({{ orders.myOrders().length }})</button>
      <button type="button" role="tab" [attr.aria-selected]="scope() === 'table'" (click)="scope.set('table')" class="rounded-full px-5 py-2 text-sm font-bold transition" [class]="scope() === 'table' ? 'bg-forest-900 text-white' : 'text-muted'">Everyone at the table ({{ orders.tableOrders().length }})</button>
    </div>

    <div class="mt-5 grid items-start gap-6 lg:grid-cols-[1fr_370px]">
      <div class="space-y-5">
        @if (list().length === 0) {
          <p class="rounded-2xl border border-dashed border-line bg-white px-5 py-8 text-center text-muted">You have not ordered anything yet. Tap <b>Order more</b> to start.</p>
        }
        @for (o of list(); track o.id) {
          <article class="overflow-hidden rounded-[28px] border border-line bg-white">
            <header class="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <h2 class="font-display text-lg font-extrabold">{{ o.id }}
                  <span class="ml-1 rounded-full bg-paper px-2.5 py-0.5 align-middle text-xs font-bold text-forest-800">{{ isMine(o) ? 'You' : label(o.guest) }}{{ o.guest.seat && o.guest.name ? ' \xB7 Seat ' + o.guest.seat : '' }} \xB7 Order {{ o.round }}</span>
                </h2>
                <p class="text-sm text-muted">Sent at {{ o.createdAt | date: 'h:mm a' }} &middot; {{ qtyOf(o) }} {{ qtyOf(o) === 1 ? 'item' : 'items' }}</p>
              </div>
              <span class="rounded-full px-4 py-1.5 text-sm font-bold" [class]="pillClass[orders.statusOf(o)]">{{ stages[idx(o)].label }}</span>
            </header>

            <div class="px-5 pb-2 pt-6 sm:px-8">
              <div class="relative">
                <div class="absolute left-[16.7%] right-[16.7%] top-[18px] h-1 rounded-full bg-line"></div>
                <div class="absolute left-[16.7%] top-[18px] h-1 rounded-full bg-forest-800 transition-[width] duration-700" [style.width]="progress(o) * 0.666 + '%'"></div>
                <ol class="relative grid grid-cols-3">
                  @for (s of stages; track s.key; let i = $index) {
                    <li class="flex flex-col items-center text-center">
                      <span
                        class="grid h-9 w-9 place-items-center rounded-full border-2 text-sm transition duration-500"
                        [class]="i < idx(o) ? 'border-forest-800 bg-forest-800 text-white' : i === idx(o) ? 'ring border-marigold-500 bg-marigold-400 text-forest-950' : 'border-line bg-white text-muted/60'"
                      >
                        @if (i < idx(o)) { <i class="fa-solid fa-check text-xs"></i> } @else { <i class="fa-solid {{ s.icon }} text-xs"></i> }
                      </span>
                      <span class="mt-2 text-[11px] font-semibold leading-tight sm:text-sm" [class]="i <= idx(o) ? 'text-ink' : 'text-muted/70'">{{ s.label }}</span>
                    </li>
                  }
                </ol>
              </div>
              <p class="mt-5 rounded-2xl bg-paper px-4 py-3 text-sm text-forest-800" aria-live="polite">
                <i class="fa-solid fa-circle-info mr-1.5"></i>{{ stages[idx(o)].hint }}.
                @if (idx(o) < 2 && orders.minutesLeft(o) > 0) { Ready in about {{ orders.minutesLeft(o) }} min. }
              </p>
              @if (o.status === 'placed') {
                <p class="mt-2 flex flex-wrap items-center gap-2 text-sm" [class]="o.seen ? 'text-leaf' : slow(o) ? 'text-chili-600' : 'text-muted'">
                  @if (o.seen) { <span><i class="fa-solid fa-check-double mr-1.5"></i>The hotel has received your order.</span> }
                  @else {
                    <span><i class="fa-solid fa-paper-plane mr-1.5"></i>Sent. Waiting for the counter to see it.</span>
                    @if (slow(o)) { <button type="button" (click)="callWaiter()" class="h-8 rounded-full bg-chili-500 px-3 text-xs font-bold text-white">Taking long? Call a waiter</button> }
                  }
                </p>
              }
            </div>

            <ul class="divide-y divide-line px-5 py-3 sm:px-8">
              @for (l of o.lines; track l.id + l.p) {
                <li class="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span class="flex min-w-0 items-center gap-2.5">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full" [class]="l.veg ? 'bg-leaf' : 'bg-red-700'"></span>
                    <span class="truncate"><span class="font-bold tabular-nums">{{ l.qty }} &times;</span> {{ l.name }} <span class="text-muted">\xB7 {{ l.portion }}</span></span>
                  </span>
                  <span class="flex items-center gap-2">
                    <span class="tabular-nums text-muted">{{ l.price * l.qty | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
                    @if (isMine(o)) {
                      <button type="button" (click)="more(o, l.id, l.p)" class="inline-flex h-8 items-center gap-1 rounded-full border border-line px-3 text-xs font-bold text-forest-800 transition hover:border-forest-700 hover:bg-paper" [attr.aria-label]="'Order more ' + l.name"><i class="fa-solid fa-plus text-[10px]"></i> More</button>
                    }
                  </span>
                </li>
              }
            </ul>
            @if (o.note) {
              <p class="mx-5 mb-4 rounded-2xl bg-marigold-300/30 px-4 py-3 text-sm sm:mx-8"><span class="font-semibold">Note:</span> {{ o.note }}</p>
            }
            @if (isMine(o)) {
              <div class="border-t border-line px-5 py-3 sm:px-8">
                <button type="button" (click)="again(o)" class="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold text-forest-800 ring-1 ring-line transition hover:bg-paper"><i class="fa-solid fa-rotate-right text-xs"></i> Order this again</button>
              </div>
            }
          </article>
        }
      </div>

      <aside class="rounded-[28px] bg-forest-900 p-6 text-white lg:sticky lg:top-24">
        <h2 class="font-display text-xl font-extrabold">My bill</h2>
        <p class="text-sm text-white/65">Your share. Others at the table have their own, or the table can pay together.</p>
        <dl class="mt-5 space-y-2 text-sm">
          <div class="flex justify-between"><dt class="text-white/70">{{ orders.myItemCount() }} items</dt><dd class="tabular-nums">{{ orders.myBill().totals.subtotal | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between"><dt class="text-white/70">GST ({{ hotel().taxRate * 100 }}%)</dt><dd class="tabular-nums">{{ orders.myBill().totals.tax | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between border-t border-dashed border-white/25 pt-3 font-display text-xl font-extrabold"><dt>Total</dt><dd class="tabular-nums text-marigold-400">{{ orders.myBill().totals.total | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
        </dl>
        @if (orders.tableGuests().length > 1) {
          <p class="mt-4 rounded-xl bg-white/10 px-3 py-2 text-xs text-white/80"><i class="fa-solid fa-users mr-1.5"></i>{{ orders.tableGuests().length }} guests at this table. Table total {{ orders.tableBill().totals.total | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}.</p>
        }
        <div class="mt-6 grid gap-2.5">
          <a [routerLink]="base() + '/menu'" class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl font-semibold ring-1 ring-white/30 transition hover:bg-white/10"><i class="fa-solid fa-plus text-xs"></i> Order more</a>
          <button type="button" (click)="requestBill()" class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display font-extrabold text-forest-950 transition hover:bg-marigold-300"><i class="fa-solid fa-receipt"></i> Get the bill</button>
        </div>
      </aside>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Orders, { className: "Orders", filePath: "src/app/features/customer/pages/orders/orders.ts", lineNumber: 15 });
})();
export {
  Orders
};
//# sourceMappingURL=chunk-QUGFDMJB.js.map
