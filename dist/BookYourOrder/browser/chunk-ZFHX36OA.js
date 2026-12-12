import {
  NotificationService
} from "./chunk-55K2STA3.js";
import {
  API_CONSTANT,
  Component,
  HttpService,
  StaffSession,
  apiUrl,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/admin/staff-admin/staff-admin.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.pk_staff_id;
function StaffAdmin_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "option", 8);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("value", r_r1.id)("selected", r_r1.id === ctx_r1.roleId());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r1.name);
  }
}
function StaffAdmin_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function StaffAdmin_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 14);
    \u0275\u0275domElement(1, "i", 16);
    \u0275\u0275text(2, "Loading");
    \u0275\u0275domElementEnd();
  }
}
function StaffAdmin_Conditional_29_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 23);
    \u0275\u0275text(1, "(you)");
    \u0275\u0275domElementEnd();
  }
}
function StaffAdmin_Conditional_29_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 26);
    \u0275\u0275domListener("click", function StaffAdmin_Conditional_29_For_2_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const s_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggle(s_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(2, "button", 27);
    \u0275\u0275domListener("click", function StaffAdmin_Conditional_29_For_2_Conditional_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const s_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.remove(s_r4));
    });
    \u0275\u0275domElement(3, "i", 28);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const s_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r4.status ? "Deactivate" : "Activate");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Remove " + s_r4.staff_name);
  }
}
function StaffAdmin_Conditional_29_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 18)(1, "span", 19);
    \u0275\u0275domElement(2, "i", 20);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 21)(4, "p", 22);
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, StaffAdmin_Conditional_29_For_2_Conditional_6_Template, 2, 0, "span", 23);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "p", 24);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "span", 25);
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(11, StaffAdmin_Conditional_29_For_2_Conditional_11_Template, 4, 2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-60", !s_r4.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", s_r4.staff_name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSelf(s_r4) ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.roleName(s_r4.fk_role_id));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isSelf(s_r4) ? 11 : -1);
  }
}
function StaffAdmin_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "ul", 15);
    \u0275\u0275repeaterCreate(1, StaffAdmin_Conditional_29_For_2_Template, 12, 7, "li", 17, _forTrack1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.staff());
  }
}
var StaffAdmin = class _StaffAdmin {
  api = inject(HttpService);
  notify = inject(NotificationService);
  session = inject(StaffSession);
  roles = signal([], ...ngDevMode ? [{ debugName: "roles" }] : (
    /* istanbul ignore next */
    []
  ));
  staff = signal([], ...ngDevMode ? [{ debugName: "staff" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  name = signal("", ...ngDevMode ? [{ debugName: "name" }] : (
    /* istanbul ignore next */
    []
  ));
  email = signal("", ...ngDevMode ? [{ debugName: "email" }] : (
    /* istanbul ignore next */
    []
  ));
  password = signal("", ...ngDevMode ? [{ debugName: "password" }] : (
    /* istanbul ignore next */
    []
  ));
  roleId = signal(0, ...ngDevMode ? [{ debugName: "roleId" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    void this.load();
  }
  roleName(id) {
    return this.roles().find((r) => r.id === id)?.name ?? "";
  }
  isSelf(s) {
    return s.pk_staff_id === this.session.user()?.id;
  }
  async load() {
    try {
      const [roles, staff] = await Promise.all([
        this.api.get(API_CONSTANT.roleList),
        this.api.get(API_CONSTANT.staffList)
      ]);
      this.roles.set(roles.filter((r) => r.name !== "owner" || true));
      this.staff.set(staff);
      if (!this.roleId())
        this.roleId.set(roles.find((r) => r.name === "counter")?.id ?? roles[0]?.id ?? 0);
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.loading.set(false);
    }
  }
  async add() {
    if (this.saving())
      return;
    if (!this.name().trim() || !this.email().trim() || this.password().length < 8) {
      this.error.set("Enter a name, an email and a password of at least 8 characters.");
      return;
    }
    this.saving.set(true);
    this.error.set("");
    try {
      await this.api.post(API_CONSTANT.staffCreate, {
        staff_name: this.name().trim(),
        email: this.email().trim(),
        password: this.password(),
        fk_role_id: this.roleId()
      });
      this.name.set("");
      this.email.set("");
      this.password.set("");
      this.notify.success("They can sign in now.", "Staff added");
      await this.load();
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.saving.set(false);
    }
  }
  async toggle(s) {
    try {
      await this.api.put(apiUrl(API_CONSTANT.staffUpdate, { id: s.pk_staff_id }), { staff_name: s.staff_name, status: !s.status });
      await this.load();
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  async remove(s) {
    if (!window.confirm(`Remove ${s.staff_name}? They will not be able to sign in.`))
      return;
    try {
      await this.api.delete(apiUrl(API_CONSTANT.staffDelete, { id: s.pk_staff_id }));
      await this.load();
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  static \u0275fac = function StaffAdmin_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffAdmin)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffAdmin, selectors: [["app-staff-admin"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 30, vars: 8, consts: [[1, "mx-auto", "w-full", "max-w-3xl", "flex-1", "px-4", "py-6", "sm:px-6", "lg:py-8"], [1, "text-3xl", "font-extrabold"], [1, "mt-1", "text-muted"], ["aria-label", "Add staff", 1, "mt-6", "grid", "gap-4", "rounded-3xl", "border", "border-line", "bg-white", "p-5", "sm:grid-cols-2"], [1, "block"], [1, "text-sm", "font-semibold"], ["type", "text", "maxlength", "60", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "capitalize", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], [3, "value", "selected"], ["type", "email", "autocomplete", "off", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "password", "autocomplete", "new-password", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["role", "alert", 1, "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "font-semibold", "text-chili-600", "sm:col-span-2"], ["type", "button", 1, "h-12", "rounded-2xl", "bg-forest-900", "px-6", "font-bold", "text-white", "hover:bg-forest-800", "disabled:opacity-60", "sm:col-span-2", 3, "click", "disabled"], ["aria-label", "Staff list", 1, "mt-6"], [1, "text-muted"], [1, "space-y-2.5"], [1, "fa-solid", "fa-circle-notch", "fa-spin", "mr-2"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-line", "bg-white", "p-3", 3, "opacity-60"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-line", "bg-white", "p-3"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-full", "bg-paper", "text-forest-700"], [1, "fa-solid", "fa-user"], [1, "min-w-0", "flex-1", "basis-40"], [1, "truncate", "font-bold"], [1, "text-xs", "font-semibold", "text-muted"], [1, "truncate", "text-sm", "text-muted"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold", "capitalize", "text-forest-800"], ["type", "button", 1, "h-10", "rounded-full", "px-4", "text-xs", "font-bold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], ["type", "button", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "text-muted", "ring-1", "ring-line", "hover:bg-chili-500/10", "hover:text-chili-600", 3, "click"], [1, "fa-solid", "fa-trash-can", "text-xs"]], template: function StaffAdmin_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "main", 0)(1, "h1", 1);
      \u0275\u0275text(2, "Staff");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "p", 2);
      \u0275\u0275text(4, "Create logins for your counter and kitchen. Each person sees only their own screen.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "section", 3)(6, "label", 4)(7, "span", 5);
      \u0275\u0275text(8, "Name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "input", 6);
      \u0275\u0275domListener("input", function StaffAdmin_Template_input_input_9_listener($event) {
        return ctx.name.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(10, "label", 4)(11, "span", 5);
      \u0275\u0275text(12, "Role");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(13, "select", 7);
      \u0275\u0275domListener("change", function StaffAdmin_Template_select_change_13_listener($event) {
        return ctx.roleId.set(+$event.target.value);
      });
      \u0275\u0275repeaterCreate(14, StaffAdmin_For_15_Template, 2, 3, "option", 8, _forTrack0);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(16, "label", 4)(17, "span", 5);
      \u0275\u0275text(18, "Email (login)");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(19, "input", 9);
      \u0275\u0275domListener("input", function StaffAdmin_Template_input_input_19_listener($event) {
        return ctx.email.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(20, "label", 4)(21, "span", 5);
      \u0275\u0275text(22, "Password (8+ characters)");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(23, "input", 10);
      \u0275\u0275domListener("input", function StaffAdmin_Template_input_input_23_listener($event) {
        return ctx.password.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(24, StaffAdmin_Conditional_24_Template, 2, 1, "p", 11);
      \u0275\u0275domElementStart(25, "button", 12);
      \u0275\u0275domListener("click", function StaffAdmin_Template_button_click_25_listener() {
        return ctx.add();
      });
      \u0275\u0275text(26);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(27, "section", 13);
      \u0275\u0275conditionalCreate(28, StaffAdmin_Conditional_28_Template, 3, 0, "p", 14)(29, StaffAdmin_Conditional_29_Template, 3, 0, "ul", 15);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275domProperty("value", ctx.name());
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.roleId());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.roles());
      \u0275\u0275advance(5);
      \u0275\u0275domProperty("value", ctx.email());
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.password());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 24 : -1);
      \u0275\u0275advance();
      \u0275\u0275domProperty("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.saving() ? "Adding..." : "Add staff");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 28 : 29);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffAdmin, [{
    type: Component,
    args: [{ selector: "app-staff-admin", host: { class: "flex flex-1 flex-col" }, template: `<main class="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
  <h1 class="text-3xl font-extrabold">Staff</h1>
  <p class="mt-1 text-muted">Create logins for your counter and kitchen. Each person sees only their own screen.</p>

  <section class="mt-6 grid gap-4 rounded-3xl border border-line bg-white p-5 sm:grid-cols-2" aria-label="Add staff">
    <label class="block"><span class="text-sm font-semibold">Name</span>
      <input type="text" maxlength="60" [value]="name()" (input)="name.set($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block"><span class="text-sm font-semibold">Role</span>
      <select [value]="roleId()" (change)="roleId.set(+$any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 capitalize outline-none focus:border-forest-700 focus:bg-white">
        @for (r of roles(); track r.id) { <option [value]="r.id" [selected]="r.id === roleId()">{{ r.name }}</option> }
      </select></label>
    <label class="block"><span class="text-sm font-semibold">Email (login)</span>
      <input type="email" autocomplete="off" [value]="email()" (input)="email.set($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    <label class="block"><span class="text-sm font-semibold">Password (8+ characters)</span>
      <input type="password" autocomplete="new-password" [value]="password()" (input)="password.set($any($event.target).value)" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none focus:border-forest-700 focus:bg-white" /></label>
    @if (error()) { <p class="rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600 sm:col-span-2" role="alert">{{ error() }}</p> }
    <button type="button" (click)="add()" [disabled]="saving()" class="h-12 rounded-2xl bg-forest-900 px-6 font-bold text-white hover:bg-forest-800 disabled:opacity-60 sm:col-span-2">{{ saving() ? 'Adding...' : 'Add staff' }}</button>
  </section>

  <section class="mt-6" aria-label="Staff list">
    @if (loading()) {
      <p class="text-muted"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Loading</p>
    } @else {
      <ul class="space-y-2.5">
        @for (s of staff(); track s.pk_staff_id) {
          <li class="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-3" [class.opacity-60]="!s.status">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-paper text-forest-700"><i class="fa-solid fa-user"></i></span>
            <div class="min-w-0 flex-1 basis-40">
              <p class="truncate font-bold">{{ s.staff_name }} @if (isSelf(s)) { <span class="text-xs font-semibold text-muted">(you)</span> }</p>
              <p class="truncate text-sm text-muted">{{ s.email }}</p>
            </div>
            <span class="rounded-full bg-paper px-3 py-1 text-xs font-bold capitalize text-forest-800">{{ roleName(s.fk_role_id) }}</span>
            @if (!isSelf(s)) {
              <button type="button" (click)="toggle(s)" class="h-10 rounded-full px-4 text-xs font-bold ring-1 ring-line hover:bg-paper">{{ s.status ? 'Deactivate' : 'Activate' }}</button>
              <button type="button" (click)="remove(s)" class="grid h-10 w-10 place-items-center rounded-full text-muted ring-1 ring-line hover:bg-chili-500/10 hover:text-chili-600" [attr.aria-label]="'Remove ' + s.staff_name"><i class="fa-solid fa-trash-can text-xs"></i></button>
            }
          </li>
        }
      </ul>
    }
  </section>
</main>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffAdmin, { className: "StaffAdmin", filePath: "src/app/features/staff/admin/staff-admin/staff-admin.ts", lineNumber: 16 });
})();
export {
  StaffAdmin
};
//# sourceMappingURL=chunk-ZFHX36OA.js.map
