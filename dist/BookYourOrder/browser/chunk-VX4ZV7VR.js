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
  ɵɵattribute,
  ɵɵclassMap,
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
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/pages/login/staff-login.ts
function StaffLogin_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function StaffLogin_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 28);
    \u0275\u0275text(1, " Signing in ");
  }
}
function StaffLogin_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sign in ");
    \u0275\u0275element(1, "i", 29);
  }
}
var StaffLogin = class _StaffLogin {
  session = inject(StaffSession);
  router = inject(Router);
  email = signal("", ...ngDevMode ? [{ debugName: "email" }] : (
    /* istanbul ignore next */
    []
  ));
  password = signal("", ...ngDevMode ? [{ debugName: "password" }] : (
    /* istanbul ignore next */
    []
  ));
  showPassword = signal(false, ...ngDevMode ? [{ debugName: "showPassword" }] : (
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
  constructor() {
    void this.session.verify().then((ok) => {
      if (ok)
        this.goHome();
    });
  }
  goHome() {
    const role = this.session.user()?.role;
    this.router.navigate(["/staff", role === "admin" ? "admin" : role ?? "counter"]);
  }
  async submit(e) {
    e.preventDefault();
    if (this.loading())
      return;
    if (!this.email().trim() || !this.password()) {
      this.error.set("Enter your email and password.");
      return;
    }
    this.loading.set(true);
    this.error.set("");
    try {
      await this.session.login(this.email(), this.password());
      this.goHome();
    } catch (err) {
      this.error.set(err.message);
    } finally {
      this.loading.set(false);
    }
  }
  static \u0275fac = function StaffLogin_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffLogin)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffLogin, selectors: [["app-staff-login"]], decls: 41, vars: 9, consts: [[1, "grid", "min-h-screen", "lg:grid-cols-[1.05fr_1fr]"], ["aria-hidden", "true", 1, "relative", "isolate", "hidden", "overflow-hidden", "bg-forest-900", "text-white", "lg:flex", "lg:flex-col", "lg:justify-between", "lg:p-12"], [1, "absolute", "inset-0", "-z-10", 2, "background", "radial-gradient(60% 60% at 70% 60%, rgba(245,163,0,.22), transparent 70%)"], [1, "flex", "items-center", "gap-3"], ["src", "images/logo.svg", "alt", "", 1, "h-10", "w-10"], [1, "font-display", "text-xl", "font-extrabold"], [1, "relative", "mx-auto", "aspect-square", "w-[min(34vw,460px)]"], [1, "spin-slow-rev", "absolute", "-inset-[7%]", "rounded-full", "border", "border-dashed", "border-white/25"], ["src", "images/dishes/chicken-biryani.svg", "alt", "", 1, "spin-slow", "h-full", "w-full", "object-contain", "drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]"], [1, "max-w-md", "font-display", "text-3xl", "font-extrabold", "leading-tight"], [1, "flex", "items-center", "justify-center", "bg-paper", "px-5", "py-10", "sm:px-10"], [1, "w-full", "max-w-md", 3, "submit"], [1, "mb-8", "flex", "items-center", "gap-3", "lg:hidden"], [1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-2", "text-muted"], [1, "mt-7", "block"], [1, "text-sm", "font-semibold"], ["type", "email", "autocomplete", "username", "placeholder", "you@yourhotel.in", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-white", "px-4", "outline-none", "transition", "focus:border-forest-700", "focus:ring-4", "focus:ring-marigold-400/40", 3, "input", "value"], [1, "mt-4", "block"], [1, "relative", "mt-1.5", "block"], ["autocomplete", "current-password", "placeholder", "Your password", 1, "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-white", "pl-4", "pr-12", "outline-none", "transition", "focus:border-forest-700", "focus:ring-4", "focus:ring-marigold-400/40", 3, "input", "type", "value"], ["type", "button", 1, "absolute", "right-2", "top-1/2", "grid", "h-9", "w-9", "-translate-y-1/2", "place-items-center", "rounded-full", "text-muted", "hover:bg-paper", 3, "click"], [1, "fa-solid"], ["role", "alert", 1, "mt-4", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "font-semibold", "text-chili-600"], ["type", "submit", 1, "mt-6", "flex", "h-14", "w-full", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "shadow-[0_8px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", "disabled:opacity-70", 3, "disabled"], [1, "mt-5", "text-center", "text-sm", "text-muted"], ["routerLink", "/staff/register", 1, "font-bold", "text-forest-800", "underline"], [1, "fa-solid", "fa-circle-exclamation", "mr-1.5"], [1, "fa-solid", "fa-circle-notch", "fa-spin"], [1, "fa-solid", "fa-arrow-right", "text-sm"]], template: function StaffLogin_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "section", 1);
      \u0275\u0275element(2, "div", 2);
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6, "Book Your Order");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 6);
      \u0275\u0275element(8, "div", 7)(9, "img", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 9);
      \u0275\u0275text(11, "New orders reach the counter the moment a guest taps Place order.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "section", 10)(13, "form", 11);
      \u0275\u0275listener("submit", function StaffLogin_Template_form_submit_13_listener($event) {
        return ctx.submit($event);
      });
      \u0275\u0275elementStart(14, "div", 12);
      \u0275\u0275element(15, "img", 4);
      \u0275\u0275elementStart(16, "span", 5);
      \u0275\u0275text(17, "Book Your Order");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "h1", 13);
      \u0275\u0275text(19, "Staff sign in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "p", 14);
      \u0275\u0275text(21, "Owner, counter and kitchen staff sign in here. You will land on your own screen.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "label", 15)(23, "span", 16);
      \u0275\u0275text(24, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "input", 17);
      \u0275\u0275listener("input", function StaffLogin_Template_input_input_25_listener($event) {
        return ctx.email.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "label", 18)(27, "span", 16);
      \u0275\u0275text(28, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 19)(30, "input", 20);
      \u0275\u0275listener("input", function StaffLogin_Template_input_input_30_listener($event) {
        return ctx.password.set($event.target.value);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "button", 21);
      \u0275\u0275listener("click", function StaffLogin_Template_button_click_31_listener() {
        return ctx.showPassword.set(!ctx.showPassword());
      });
      \u0275\u0275element(32, "i", 22);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(33, StaffLogin_Conditional_33_Template, 3, 1, "p", 23);
      \u0275\u0275elementStart(34, "button", 24);
      \u0275\u0275conditionalCreate(35, StaffLogin_Conditional_35_Template, 2, 0)(36, StaffLogin_Conditional_36_Template, 2, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "p", 25);
      \u0275\u0275text(38, "New hotel? ");
      \u0275\u0275elementStart(39, "a", 26);
      \u0275\u0275text(40, "Create your hotel account");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(25);
      \u0275\u0275property("value", ctx.email());
      \u0275\u0275advance(5);
      \u0275\u0275property("type", ctx.showPassword() ? "text" : "password")("value", ctx.password());
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", ctx.showPassword() ? "Hide password" : "Show password");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.showPassword() ? "fa-eye-slash" : "fa-eye");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 33 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 35 : 36);
    }
  }, dependencies: [RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffLogin, [{
    type: Component,
    args: [{ selector: "app-staff-login", imports: [RouterLink], template: `<div class="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
  <section class="relative isolate hidden overflow-hidden bg-forest-900 text-white lg:flex lg:flex-col lg:justify-between lg:p-12" aria-hidden="true">
    <div class="absolute inset-0 -z-10" style="background: radial-gradient(60% 60% at 70% 60%, rgba(245,163,0,.22), transparent 70%)"></div>
    <div class="flex items-center gap-3"><img src="images/logo.svg" alt="" class="h-10 w-10" /><span class="font-display text-xl font-extrabold">Book Your Order</span></div>
    <div class="relative mx-auto aspect-square w-[min(34vw,460px)]">
      <div class="spin-slow-rev absolute -inset-[7%] rounded-full border border-dashed border-white/25"></div>
      <img src="images/dishes/chicken-biryani.svg" alt="" class="spin-slow h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]" />
    </div>
    <p class="max-w-md font-display text-3xl font-extrabold leading-tight">New orders reach the counter the moment a guest taps Place order.</p>
  </section>

  <section class="flex items-center justify-center bg-paper px-5 py-10 sm:px-10">
    <form (submit)="submit($event)" class="w-full max-w-md">
      <div class="mb-8 flex items-center gap-3 lg:hidden"><img src="images/logo.svg" alt="" class="h-10 w-10" /><span class="font-display text-xl font-extrabold">Book Your Order</span></div>
      <h1 class="text-3xl font-extrabold sm:text-4xl">Staff sign in</h1>
      <p class="mt-2 text-muted">Owner, counter and kitchen staff sign in here. You will land on your own screen.</p>

      <label class="mt-7 block">
        <span class="text-sm font-semibold">Email</span>
        <input type="email" autocomplete="username" placeholder="you@yourhotel.in" [value]="email()" (input)="email.set($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-white px-4 outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-marigold-400/40" />
      </label>
      <label class="mt-4 block">
        <span class="text-sm font-semibold">Password</span>
        <span class="relative mt-1.5 block">
          <input [type]="showPassword() ? 'text' : 'password'" autocomplete="current-password" placeholder="Your password" [value]="password()" (input)="password.set($any($event.target).value)" class="h-12 w-full rounded-2xl border border-line bg-white pl-4 pr-12 outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-marigold-400/40" />
          <button type="button" (click)="showPassword.set(!showPassword())" class="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-paper" [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"><i class="fa-solid" [class]="showPassword() ? 'fa-eye-slash' : 'fa-eye'"></i></button>
        </span>
      </label>

      @if (error()) { <p class="mt-4 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600" role="alert"><i class="fa-solid fa-circle-exclamation mr-1.5"></i>{{ error() }}</p> }
      <button type="submit" [disabled]="loading()" class="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 shadow-[0_8px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none disabled:opacity-70">
        @if (loading()) { <i class="fa-solid fa-circle-notch fa-spin"></i> Signing in } @else { Sign in <i class="fa-solid fa-arrow-right text-sm"></i> }
      </button>
      <p class="mt-5 text-center text-sm text-muted">New hotel? <a routerLink="/staff/register" class="font-bold text-forest-800 underline">Create your hotel account</a></p>
    </form>
  </section>
</div>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffLogin, { className: "StaffLogin", filePath: "src/app/features/staff/pages/login/staff-login.ts", lineNumber: 10 });
})();
export {
  StaffLogin
};
//# sourceMappingURL=chunk-VX4ZV7VR.js.map
