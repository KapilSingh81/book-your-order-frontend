import {
  Component,
  Router,
  RouterLink,
  StaffSession,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-5QXLLTL3.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// src/app/features/staff/pages/register/staff-register.ts
function StaffRegister_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function StaffRegister_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 21);
    \u0275\u0275text(1, " Creating ");
  }
}
function StaffRegister_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Create account ");
    \u0275\u0275element(1, "i", 22);
  }
}
var StaffRegister = class _StaffRegister {
  session = inject(StaffSession);
  router = inject(Router);
  form = signal({ hotel_name: "", phone_number: "", hotel_address: "", owner_name: "", email: "", password: "" }, ...ngDevMode ? [{ debugName: "form" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  set(key, v) {
    this.form.update((f) => __spreadProps(__spreadValues({}, f), { [key]: v }));
  }
  async submit(e) {
    e.preventDefault();
    if (this.loading())
      return;
    const f = this.form();
    if (Object.values(f).some((v) => !v.trim())) {
      this.error.set("Please fill in every field.");
      return;
    }
    if (f.password.length < 8) {
      this.error.set("Password must be at least 8 characters.");
      return;
    }
    this.loading.set(true);
    this.error.set("");
    try {
      await this.session.registerHotel(f);
      this.router.navigate(["/staff/admin/menu"]);
    } catch (err) {
      this.error.set(err.message);
    } finally {
      this.loading.set(false);
    }
  }
  static \u0275fac = function StaffRegister_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffRegister)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffRegister, selectors: [["app-staff-register"]], decls: 43, vars: 9, consts: [[1, "flex", "min-h-screen", "items-center", "justify-center", "bg-paper", "px-5", "py-10"], [1, "w-full", "max-w-xl", "rounded-[28px]", "border", "border-line", "bg-white", "p-6", "sm:p-8", 3, "submit"], [1, "mb-6", "flex", "items-center", "gap-3"], ["src", "images/logo.svg", "alt", "", 1, "h-10", "w-10"], [1, "font-display", "text-xl", "font-extrabold"], [1, "text-3xl", "font-extrabold"], [1, "mt-2", "text-muted"], [1, "mt-6", "grid", "gap-4", "sm:grid-cols-2"], [1, "block", "sm:col-span-2"], [1, "text-sm", "font-semibold"], ["type", "text", "maxlength", "60", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "block"], ["type", "tel", "maxlength", "20", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "text", "maxlength", "60", "autocomplete", "name", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "text", "maxlength", "120", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "email", "autocomplete", "username", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "password", "autocomplete", "new-password", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["role", "alert", 1, "mt-4", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "font-semibold", "text-chili-600"], ["type", "submit", 1, "mt-6", "flex", "h-14", "w-full", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "shadow-[0_8px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", "disabled:opacity-70", 3, "disabled"], [1, "mt-5", "text-center", "text-sm", "text-muted"], ["routerLink", "/staff/login", 1, "font-bold", "text-forest-800", "underline"], [1, "fa-solid", "fa-circle-notch", "fa-spin"], [1, "fa-solid", "fa-arrow-right", "text-sm"]], template: function StaffRegister_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "form", 1);
      \u0275\u0275listener("submit", function StaffRegister_Template_form_submit_1_listener($event) {
        return ctx.submit($event);
      });
      \u0275\u0275elementStart(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "span", 4);
      \u0275\u0275text(5, "Book Your Order");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "h1", 5);
      \u0275\u0275text(7, "Create your hotel account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "You become the owner. Add your menu, tables and staff after this.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 7)(11, "label", 8)(12, "span", 9);
      \u0275\u0275text(13, "Hotel or restaurant name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 10);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_14_listener($event) {
        return ctx.set("hotel_name", $event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "label", 11)(16, "span", 9);
      \u0275\u0275text(17, "Phone");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 12);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_18_listener($event) {
        return ctx.set("phone_number", $event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "label", 11)(20, "span", 9);
      \u0275\u0275text(21, "Your name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_22_listener($event) {
        return ctx.set("owner_name", $event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "label", 8)(24, "span", 9);
      \u0275\u0275text(25, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 14);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_26_listener($event) {
        return ctx.set("hotel_address", $event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "label", 11)(28, "span", 9);
      \u0275\u0275text(29, "Email (your login)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 15);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_30_listener($event) {
        return ctx.set("email", $event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "label", 11)(32, "span", 9);
      \u0275\u0275text(33, "Password (8+ characters)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "input", 16);
      \u0275\u0275listener("input", function StaffRegister_Template_input_input_34_listener($event) {
        return ctx.set("password", $event.target.value);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(35, StaffRegister_Conditional_35_Template, 2, 1, "p", 17);
      \u0275\u0275elementStart(36, "button", 18);
      \u0275\u0275conditionalCreate(37, StaffRegister_Conditional_37_Template, 2, 0)(38, StaffRegister_Conditional_38_Template, 2, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "p", 19);
      \u0275\u0275text(40, "Already registered? ");
      \u0275\u0275elementStart(41, "a", 20);
      \u0275\u0275text(42, "Sign in");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275property("value", ctx.form().hotel_name);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.form().phone_number);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.form().owner_name);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.form().hotel_address);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.form().email);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.form().password);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 37 : 38);
    }
  }, dependencies: [RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffRegister, [{
    type: Component,
    args: [{ selector: "app-staff-register", imports: [RouterLink], template: `<div class="flex min-h-screen items-center justify-center bg-paper px-5 py-10">
  <form (submit)="submit($event)" class="w-full max-w-xl rounded-[28px] border border-line bg-white p-6 sm:p-8">
    <div class="mb-6 flex items-center gap-3"><img src="images/logo.svg" alt="" class="h-10 w-10" /><span class="font-display text-xl font-extrabold">Book Your Order</span></div>
    <h1 class="text-3xl font-extrabold">Create your hotel account</h1>
    <p class="mt-2 text-muted">You become the owner. Add your menu, tables and staff after this.</p>

    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <label class="block sm:col-span-2"><span class="text-sm font-semibold">Hotel or restaurant name</span>
        <input type="text" maxlength="60" [value]="form().hotel_name" (input)="set('hotel_name', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
      <label class="block"><span class="text-sm font-semibold">Phone</span>
        <input type="tel" maxlength="20" [value]="form().phone_number" (input)="set('phone_number', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
      <label class="block"><span class="text-sm font-semibold">Your name</span>
        <input type="text" maxlength="60" autocomplete="name" [value]="form().owner_name" (input)="set('owner_name', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
      <label class="block sm:col-span-2"><span class="text-sm font-semibold">Address</span>
        <input type="text" maxlength="120" [value]="form().hotel_address" (input)="set('hotel_address', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
      <label class="block"><span class="text-sm font-semibold">Email (your login)</span>
        <input type="email" autocomplete="username" [value]="form().email" (input)="set('email', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
      <label class="block"><span class="text-sm font-semibold">Password (8+ characters)</span>
        <input type="password" autocomplete="new-password" [value]="form().password" (input)="set('password', $any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    </div>

    @if (error()) { <p class="mt-4 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p> }
    <button type="submit" [disabled]="loading()" class="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 shadow-[0_8px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none disabled:opacity-70">
      @if (loading()) { <i class="fa-solid fa-circle-notch fa-spin"></i> Creating } @else { Create account <i class="fa-solid fa-arrow-right text-sm"></i> }
    </button>
    <p class="mt-5 text-center text-sm text-muted">Already registered? <a routerLink="/staff/login" class="font-bold text-forest-800 underline">Sign in</a></p>
  </form>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffRegister, { className: "StaffRegister", filePath: "src/app/features/staff/pages/register/staff-register.ts", lineNumber: 10 });
})();
export {
  StaffRegister
};
//# sourceMappingURL=chunk-B6QWHFFD.js.map
