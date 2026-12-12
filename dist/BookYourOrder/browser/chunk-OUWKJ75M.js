import {
  SwUpdate
} from "./chunk-C3VQB6PZ.js";
import {
  Injectable,
  computed,
  filter,
  inject,
  loadJson,
  saveJson,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5QXLLTL3.js";

// src/app/features/shared/services/pwa.service.ts
var DISMISS_KEY = "byo-install-dismissed";
var WEEK = 7 * 24 * 3600 * 1e3;
var PwaService = class _PwaService {
  sw = inject(SwUpdate, { optional: true });
  online = signal(typeof navigator === "undefined" ? true : navigator.onLine, ...ngDevMode ? [{ debugName: "online" }] : (
    /* istanbul ignore next */
    []
  ));
  updateReady = signal(false, ...ngDevMode ? [{ debugName: "updateReady" }] : (
    /* istanbul ignore next */
    []
  ));
  installEvent = signal(null, ...ngDevMode ? [{ debugName: "installEvent" }] : (
    /* istanbul ignore next */
    []
  ));
  dismissedAt = signal(loadJson(DISMISS_KEY, 0), ...ngDevMode ? [{ debugName: "dismissedAt" }] : (
    /* istanbul ignore next */
    []
  ));
  standalone = typeof window !== "undefined" && (window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true);
  /** iPhone / iPad: Safari me install ka button nahi hota, sirf Share -> Add to Home Screen */
  isIos = typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);
  installed = signal(this.standalone, ...ngDevMode ? [{ debugName: "installed" }] : (
    /* istanbul ignore next */
    []
  ));
  canInstall = computed(() => !this.installed() && Date.now() - this.dismissedAt() > WEEK && (this.installEvent() !== null || this.isIos), ...ngDevMode ? [{ debugName: "canInstall" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Browser ka apna install prompt mil sakta hai (Android / Chrome) */
  hasNativePrompt = computed(() => this.installEvent() !== null, ...ngDevMode ? [{ debugName: "hasNativePrompt" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    if (typeof window === "undefined")
      return;
    window.addEventListener("online", () => this.online.set(true));
    window.addEventListener("offline", () => this.online.set(false));
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      this.installEvent.set(e);
    });
    window.addEventListener("appinstalled", () => {
      this.installed.set(true);
      this.installEvent.set(null);
    });
    if (this.sw?.isEnabled) {
      this.sw.versionUpdates.pipe(filter((e) => e.type === "VERSION_READY")).subscribe(() => this.updateReady.set(true));
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden)
          void this.sw.checkForUpdate().catch(() => void 0);
      });
    }
  }
  async install() {
    const e = this.installEvent();
    if (!e)
      return;
    await e.prompt();
    const choice = await e.userChoice;
    this.installEvent.set(null);
    if (choice.outcome === "dismissed")
      this.dismissInstall();
  }
  dismissInstall() {
    const now = Date.now();
    this.dismissedAt.set(now);
    saveJson(DISMISS_KEY, now);
  }
  async applyUpdate() {
    try {
      await this.sw?.activateUpdate();
    } catch {
    }
    document.location.reload();
  }
  /**
   * Install hone par app is naam se banega aur isi page par khulega.
   * Customer: /h/<hotel>?t=<table>&k=<secret>.  Staff: /staff/counter.
   */
  setManifest(opts) {
    if (typeof document === "undefined")
      return;
    const link = document.getElementById("app-manifest");
    if (!link)
      return;
    const origin = location.origin;
    const icon = (f) => `${origin}${new URL(document.baseURI).pathname}icons/${f}`;
    const manifest = {
      name: opts.name,
      short_name: opts.shortName.slice(0, 12),
      description: "Scan, order and pay at your table.",
      id: `${origin}${opts.startPath.split("?")[0]}`,
      start_url: `${origin}${opts.startPath}`,
      scope: `${origin}/`,
      display: "standalone",
      orientation: "portrait",
      background_color: "#0c3530",
      theme_color: "#0c3530",
      icons: [
        { src: icon("icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
        { src: icon("icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
        { src: icon("icon-maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" }
      ]
    };
    const old = link.dataset["blob"];
    const url = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" }));
    link.href = url;
    link.dataset["blob"] = url;
    if (old)
      URL.revokeObjectURL(old);
  }
  static \u0275fac = function PwaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PwaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PwaService, factory: _PwaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PwaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  PwaService
};
//# sourceMappingURL=chunk-OUWKJ75M.js.map
