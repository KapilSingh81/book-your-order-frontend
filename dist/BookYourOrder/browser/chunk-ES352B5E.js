import {
  SwPush
} from "./chunk-C3VQB6PZ.js";
import {
  API_CONSTANT,
  HttpService,
  Injectable,
  computed,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5QXLLTL3.js";

// src/app/features/staff/services/staff-notify.service.ts
var StaffNotifyService = class _StaffNotifyService {
  push = inject(SwPush, { optional: true });
  api = inject(HttpService);
  supported = !!this.push?.isEnabled && typeof Notification !== "undefined";
  permission = signal(typeof Notification === "undefined" ? "denied" : Notification.permission, ...ngDevMode ? [{ debugName: "permission" }] : (
    /* istanbul ignore next */
    []
  ));
  enabled = signal(false, ...ngDevMode ? [{ debugName: "enabled" }] : (
    /* istanbul ignore next */
    []
  ));
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : (
    /* istanbul ignore next */
    []
  ));
  blocked = computed(() => this.permission() === "denied", ...ngDevMode ? [{ debugName: "blocked" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Login ke baad: permission pehle se mili hui hai to is device ko dobara server par pakka kar do */
  async init() {
    if (!this.supported)
      return;
    try {
      const sub = await firstValueFrom(this.push.subscription);
      if (sub && Notification.permission === "granted") {
        await this.api.post(API_CONSTANT.pushSubscribe, { subscription: sub.toJSON() });
        this.enabled.set(true);
      } else {
        this.enabled.set(false);
      }
    } catch {
    }
  }
  async enable() {
    if (!this.supported)
      throw new Error("Notifications work in the installed app on https. Open the published site and add it to your home screen.");
    this.busy.set(true);
    try {
      const { publicKey } = await this.api.get(API_CONSTANT.pushKey);
      if (!publicKey)
        throw new Error("Notifications are not set up on the server yet (VAPID keys missing).");
      const sub = await this.push.requestSubscription({ serverPublicKey: publicKey });
      this.permission.set(Notification.permission);
      await this.api.post(API_CONSTANT.pushSubscribe, { subscription: sub.toJSON() });
      this.enabled.set(true);
    } catch (e) {
      this.permission.set(Notification.permission);
      if (Notification.permission === "denied")
        throw new Error("Notifications are blocked. Allow them in the browser or phone settings for this site.");
      throw e;
    } finally {
      this.busy.set(false);
    }
  }
  async disable() {
    this.busy.set(true);
    try {
      const sub = await firstValueFrom(this.push.subscription);
      if (sub) {
        await this.api.post(API_CONSTANT.pushUnsubscribe, { endpoint: sub.endpoint });
        await sub.unsubscribe();
      }
      this.enabled.set(false);
    } finally {
      this.busy.set(false);
    }
  }
  flashTimer = null;
  baseTitle = "";
  /** Tab chhupa ho to title blink kare ("(1) New order") aur phone vibrate kare */
  attention(text) {
    try {
      navigator.vibrate?.([200, 100, 200]);
    } catch {
    }
    if (!document.hidden || this.flashTimer)
      return;
    this.baseTitle = document.title;
    let on = false;
    this.flashTimer = setInterval(() => {
      on = !on;
      document.title = on ? `\u{1F514} ${text}` : this.baseTitle;
      if (!document.hidden)
        this.stopFlash();
    }, 1e3);
  }
  stopFlash() {
    if (this.flashTimer)
      clearInterval(this.flashTimer);
    this.flashTimer = null;
    if (this.baseTitle)
      document.title = this.baseTitle;
  }
  static \u0275fac = function StaffNotifyService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffNotifyService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StaffNotifyService, factory: _StaffNotifyService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffNotifyService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  StaffNotifyService
};
//# sourceMappingURL=chunk-ES352B5E.js.map
