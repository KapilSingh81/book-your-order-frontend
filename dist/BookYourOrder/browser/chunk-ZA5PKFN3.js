import {
  NotificationService
} from "./chunk-55K2STA3.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/admin/hotel-admin/hotel-admin.ts
var _forTrack0 = ($index, $item) => $item.id;
function HotelAdmin_For_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 35);
    \u0275\u0275domListener("click", function HotelAdmin_For_66_Template_button_click_0_listener() {
      const m_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setMode(m_r2.id));
    });
    \u0275\u0275domElementStart(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const m_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.hotel().geoMode === m_r2.id ? "border-forest-900 bg-forest-900/5" : "border-line hover:border-forest-700");
    \u0275\u0275attribute("aria-checked", ctx_r2.hotel().geoMode === m_r2.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r2.hint);
  }
}
var HotelAdmin = class _HotelAdmin {
  menu = inject(MenuService);
  notify = inject(NotificationService);
  hotel = this.menu.hotel;
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
    /* istanbul ignore next */
    []
  ));
  async save(patch, logo, done = "Hotel details saved.") {
    this.saving.set(true);
    try {
      await this.menu.updateHotel(patch, logo);
      this.notify.success(done, "Saved");
    } catch (e) {
      this.notify.error(e.message, "Could not save");
      await this.menu.refresh();
    } finally {
      this.saving.set(false);
    }
  }
  locating = signal(false, ...ngDevMode ? [{ debugName: "locating" }] : (
    /* istanbul ignore next */
    []
  ));
  modes = [
    { id: "off", label: "Off", hint: "Anyone with the QR link can order." },
    { id: "warn", label: "Flag", hint: 'Order comes in, but a red "Outside hotel" tag shows on the ticket so you can remove it.' },
    { id: "block", label: "Block", hint: "Orders from outside the hotel are refused. Guests must allow location." }
  ];
  /** Owner hotel ke andar khade ho kar dabaye: wahi hotel ka centre ban jata hai */
  useMyLocation() {
    if (!("geolocation" in navigator)) {
      this.notify.warning("This browser cannot share location.", "Location");
      return;
    }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition((p) => {
      this.locating.set(false);
      void this.save({ lat: Number(p.coords.latitude.toFixed(6)), lng: Number(p.coords.longitude.toFixed(6)) }, null, "Hotel location saved.");
    }, () => {
      this.locating.set(false);
      this.notify.warning("Allow location access for this site and try again.", "Location blocked");
    }, { enableHighAccuracy: true, timeout: 12e3 });
  }
  setMode(m) {
    void this.save({ geoMode: m }, null, "Location check updated.");
  }
  setRadius(v) {
    const n = Math.round(Number(v));
    if (n >= 30 && n <= 5e3)
      void this.save({ geoRadius: n }, null, "Radius saved.");
    else
      this.notify.warning("Radius must be between 30 and 5000 metres.", "Check the radius");
  }
  set(key, v) {
    void this.save({ [key]: v });
  }
  setTax(v) {
    const n = Number(v.replace(/[^\d.]/g, ""));
    if (Number.isFinite(n) && n >= 0 && n <= 40)
      void this.save({ taxRate: n / 100 });
    else
      this.notify.warning("GST must be between 0 and 40.", "Check the GST");
  }
  setWebsite(v) {
    const t = v.trim();
    void this.save({ website: t && !/^https?:\/\//i.test(t) ? `https://${t}` : t });
  }
  setLogo(e) {
    const input = e.target;
    const f = input.files?.[0];
    input.value = "";
    if (!f)
      return;
    if (f.size > 2 * 1024 * 1024) {
      this.notify.warning("Choose an image under 2 MB.", "Logo too big");
      return;
    }
    void this.save({}, f, "Logo updated.");
  }
  static \u0275fac = function HotelAdmin_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelAdmin)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelAdmin, selectors: [["app-hotel-admin"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 75, vars: 16, consts: [[1, "mx-auto", "w-full", "max-w-3xl", "flex-1", "px-4", "py-6", "sm:px-6", "lg:py-8"], [1, "text-3xl", "font-extrabold"], [1, "mt-1", "text-muted"], ["aria-label", "Hotel details", 1, "mt-6", "grid", "gap-4", "rounded-3xl", "border", "border-line", "bg-white", "p-5", "sm:grid-cols-2"], [1, "block", "sm:col-span-2"], [1, "text-sm", "font-semibold"], ["type", "text", "maxlength", "40", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], [1, "font-normal", "text-muted"], ["type", "text", "maxlength", "50", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["type", "text", "maxlength", "90", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], [1, "block"], ["type", "tel", "maxlength", "20", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["type", "text", "maxlength", "15", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "uppercase", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["type", "text", "inputmode", "decimal", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "tabular-nums", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], [1, "mt-1", "block", "text-xs", "text-muted"], ["type", "url", "placeholder", "https://yourhotel.in", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["aria-label", "Logo", 1, "mt-6", "rounded-3xl", "border", "border-line", "bg-white", "p-5"], [1, "font-display", "text-lg", "font-extrabold"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-4"], ["alt", "", "width", "64", "height", "64", 1, "h-16", "w-16", "rounded-2xl", "bg-paper", "object-contain", "p-1", 3, "src"], [1, "inline-flex", "h-11", "cursor-pointer", "items-center", "gap-2", "rounded-xl", "px-5", "text-sm", "font-bold", "ring-1", "ring-line", "hover:bg-paper"], [1, "fa-solid", "fa-upload"], ["type", "file", "accept", "image/*", 1, "sr-only", 3, "change"], ["aria-label", "Order location check", 1, "mt-6", "rounded-3xl", "border", "border-line", "bg-white", "p-5"], [1, "mt-1", "text-sm", "text-muted"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-11", "items-center", "gap-2", "rounded-xl", "px-5", "text-sm", "font-bold", "ring-1", "ring-line", "hover:bg-paper", "disabled:opacity-60", 3, "click", "disabled"], [1, "fa-solid", "fa-location-crosshairs"], [1, "text-sm"], [1, "mt-4", "block", "max-w-xs"], ["type", "number", "min", "30", "max", "5000", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "tabular-nums", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["role", "radiogroup", "aria-label", "Location check mode", 1, "mt-4", "grid", "gap-2", "sm:grid-cols-3"], ["type", "button", "role", "radio", 1, "rounded-2xl", "border-2", "p-3", "text-left", "transition", 3, "class"], ["aria-label", "Menu link", 1, "mt-6", "rounded-3xl", "bg-forest-900/5", "p-5", "text-sm", "text-forest-900"], [1, "mt-1"], ["type", "button", "role", "radio", 1, "rounded-2xl", "border-2", "p-3", "text-left", "transition", 3, "click"], [1, "block", "font-display", "font-extrabold"], [1, "mt-0.5", "block", "text-xs", "text-muted"]], template: function HotelAdmin_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "main", 0)(1, "h1", 1);
      \u0275\u0275text(2, "Hotel details");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "p", 2);
      \u0275\u0275text(4, "These appear on the QR cards, the guests' menu and the printed bill.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "section", 3)(6, "label", 4)(7, "span", 5);
      \u0275\u0275text(8, "Hotel name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "input", 6);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_9_listener($event) {
        return ctx.set("name", $event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(10, "label", 4)(11, "span", 5);
      \u0275\u0275text(12, "Tagline ");
      \u0275\u0275domElementStart(13, "span", 7);
      \u0275\u0275text(14, "(shown on the QR card)");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(15, "input", 8);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_15_listener($event) {
        return ctx.set("tagline", $event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(16, "label", 4)(17, "span", 5);
      \u0275\u0275text(18, "Address");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(19, "input", 9);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_19_listener($event) {
        return ctx.set("address", $event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(20, "label", 10)(21, "span", 5);
      \u0275\u0275text(22, "Phone");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(23, "input", 11);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_23_listener($event) {
        return ctx.set("phone", $event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(24, "label", 10)(25, "span", 5);
      \u0275\u0275text(26, "GSTIN");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(27, "input", 12);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_27_listener($event) {
        return ctx.set("gstin", $event.target.value.toUpperCase());
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(28, "label", 10)(29, "span", 5);
      \u0275\u0275text(30, "GST on the bill (%)");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(31, "input", 13);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_31_listener($event) {
        return ctx.setTax($event.target.value);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(32, "span", 14);
      \u0275\u0275text(33, "Split equally into CGST and SGST.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(34, "label", 10)(35, "span", 5);
      \u0275\u0275text(36, "Website address for QR codes");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(37, "input", 15);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_37_listener($event) {
        return ctx.setWebsite($event.target.value);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(38, "span", 14);
      \u0275\u0275text(39, "The address where this app is published. Guests are sent here when they scan. Leave it empty to use the address you are on now.");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(40, "section", 16)(41, "h2", 17);
      \u0275\u0275text(42, "Logo");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(43, "div", 18);
      \u0275\u0275domElement(44, "img", 19);
      \u0275\u0275domElementStart(45, "label", 20);
      \u0275\u0275domElement(46, "i", 21);
      \u0275\u0275text(47, " Upload a logo");
      \u0275\u0275domElementStart(48, "input", 22);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_48_listener($event) {
        return ctx.setLogo($event);
      });
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(49, "section", 23)(50, "h2", 17);
      \u0275\u0275text(51, "Order location check");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(52, "p", 24);
      \u0275\u0275text(53, "Stops people who scanned the QR and then left from ordering. The guest's phone shares its location only at the moment of ordering.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(54, "div", 25)(55, "button", 26);
      \u0275\u0275domListener("click", function HotelAdmin_Template_button_click_55_listener() {
        return ctx.useMyLocation();
      });
      \u0275\u0275domElement(56, "i", 27);
      \u0275\u0275text(57);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(58, "span", 28);
      \u0275\u0275text(59);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(60, "label", 29)(61, "span", 5);
      \u0275\u0275text(62, "Allowed distance (metres)");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(63, "input", 30);
      \u0275\u0275domListener("change", function HotelAdmin_Template_input_change_63_listener($event) {
        return ctx.setRadius($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(64, "div", 31);
      \u0275\u0275repeaterCreate(65, HotelAdmin_For_66_Template, 5, 5, "button", 32, _forTrack0);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(67, "section", 33)(68, "h2", 17);
      \u0275\u0275text(69, "Your menu link");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(70, "p", 34);
      \u0275\u0275text(71, "Guests open ");
      \u0275\u0275domElementStart(72, "b");
      \u0275\u0275text(73);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(74, " after scanning. The link name stays the same even if you rename the hotel, so printed QR codes keep working.");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275domProperty("value", ctx.hotel().name);
      \u0275\u0275advance(6);
      \u0275\u0275domProperty("value", ctx.hotel().tagline);
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.hotel().address);
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.hotel().phone);
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.hotel().gstin);
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.hotel().taxRate * 100);
      \u0275\u0275advance(6);
      \u0275\u0275domProperty("value", ctx.hotel().website);
      \u0275\u0275advance(7);
      \u0275\u0275domProperty("src", ctx.menu.logoOf(), \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(11);
      \u0275\u0275domProperty("disabled", ctx.locating());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.locating() ? "Finding..." : "Use my current location");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.hotel().lat !== null ? "text-leaf" : "text-muted");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.hotel().lat !== null ? "Saved: " + ctx.hotel().lat + ", " + ctx.hotel().lng : "Stand inside the hotel and tap the button.");
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.hotel().geoRadius);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.modes);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate2("", ctx.menu.siteAddress(), "/h/", ctx.hotel().slug);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HotelAdmin, [{
    type: Component,
    args: [{ selector: "app-hotel-admin", host: { class: "flex flex-1 flex-col" }, template: `<main class="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
  <h1 class="text-3xl font-extrabold">Hotel details</h1>
  <p class="mt-1 text-muted">These appear on the QR cards, the guests' menu and the printed bill.</p>

  <section class="mt-6 grid gap-4 rounded-3xl border border-line bg-white p-5 sm:grid-cols-2" aria-label="Hotel details">
    <label class="block sm:col-span-2"><span class="text-sm font-semibold">Hotel name</span>
      <input type="text" maxlength="40" [value]="hotel().name" (change)="set('name', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block sm:col-span-2"><span class="text-sm font-semibold">Tagline <span class="font-normal text-muted">(shown on the QR card)</span></span>
      <input type="text" maxlength="50" [value]="hotel().tagline" (change)="set('tagline', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block sm:col-span-2"><span class="text-sm font-semibold">Address</span>
      <input type="text" maxlength="90" [value]="hotel().address" (change)="set('address', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block"><span class="text-sm font-semibold">Phone</span>
      <input type="tel" maxlength="20" [value]="hotel().phone" (change)="set('phone', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block"><span class="text-sm font-semibold">GSTIN</span>
      <input type="text" maxlength="15" [value]="hotel().gstin" (change)="set('gstin', $any($event.target).value.toUpperCase())" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 uppercase outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block"><span class="text-sm font-semibold">GST on the bill (%)</span>
      <input type="text" inputmode="decimal" [value]="hotel().taxRate * 100" (change)="setTax($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 tabular-nums outline-none focus:border-forest-700 focus:bg-white" />
      <span class="mt-1 block text-xs text-muted">Split equally into CGST and SGST.</span></label>
    <label class="block"><span class="text-sm font-semibold">Website address for QR codes</span>
      <input type="url" placeholder="https://yourhotel.in" [value]="hotel().website" (change)="setWebsite($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" />
      <span class="mt-1 block text-xs text-muted">The address where this app is published. Guests are sent here when they scan. Leave it empty to use the address you are on now.</span></label>
  </section>

  <section class="mt-6 rounded-3xl border border-line bg-white p-5" aria-label="Logo">
    <h2 class="font-display text-lg font-extrabold">Logo</h2>
    <div class="mt-3 flex flex-wrap items-center gap-4">
      <img [src]="menu.logoOf()" alt="" class="h-16 w-16 rounded-2xl bg-paper object-contain p-1" width="64" height="64" />
      <label class="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl px-5 text-sm font-bold ring-1 ring-line hover:bg-paper"><i class="fa-solid fa-upload"></i> Upload a logo<input type="file" accept="image/*" class="sr-only" (change)="setLogo($event)" /></label>
    </div>
  </section>

  <section class="mt-6 rounded-3xl border border-line bg-white p-5" aria-label="Order location check">
    <h2 class="font-display text-lg font-extrabold">Order location check</h2>
    <p class="mt-1 text-sm text-muted">Stops people who scanned the QR and then left from ordering. The guest's phone shares its location only at the moment of ordering.</p>
    <div class="mt-4 flex flex-wrap items-center gap-3">
      <button type="button" (click)="useMyLocation()" [disabled]="locating()" class="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold ring-1 ring-line hover:bg-paper disabled:opacity-60"><i class="fa-solid fa-location-crosshairs"></i> {{ locating() ? 'Finding...' : 'Use my current location' }}</button>
      <span class="text-sm" [class]="hotel().lat !== null ? 'text-leaf' : 'text-muted'">{{ hotel().lat !== null ? 'Saved: ' + hotel().lat + ', ' + hotel().lng : 'Stand inside the hotel and tap the button.' }}</span>
    </div>
    <label class="mt-4 block max-w-xs"><span class="text-sm font-semibold">Allowed distance (metres)</span>
      <input type="number" min="30" max="5000" [value]="hotel().geoRadius" (change)="setRadius($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 tabular-nums outline-none focus:border-forest-700 focus:bg-white" /></label>
    <div class="mt-4 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Location check mode">
      @for (m of modes; track m.id) {
        <button type="button" role="radio" [attr.aria-checked]="hotel().geoMode === m.id" (click)="setMode(m.id)" class="rounded-2xl border-2 p-3 text-left transition" [class]="hotel().geoMode === m.id ? 'border-forest-900 bg-forest-900/5' : 'border-line hover:border-forest-700'">
          <span class="block font-display font-extrabold">{{ m.label }}</span><span class="mt-0.5 block text-xs text-muted">{{ m.hint }}</span>
        </button>
      }
    </div>
  </section>

  <section class="mt-6 rounded-3xl bg-forest-900/5 p-5 text-sm text-forest-900" aria-label="Menu link">
    <h2 class="font-display text-lg font-extrabold">Your menu link</h2>
    <p class="mt-1">Guests open <b>{{ menu.siteAddress() }}/h/{{ hotel().slug }}</b> after scanning. The link name stays the same even if you rename the hotel, so printed QR codes keep working.</p>
  </section>
</main>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelAdmin, { className: "HotelAdmin", filePath: "src/app/features/staff/admin/hotel-admin/hotel-admin.ts", lineNumber: 11 });
})();
export {
  HotelAdmin
};
//# sourceMappingURL=chunk-ZA5PKFN3.js.map
