import { Injectable, computed, inject, signal } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs';
import { loadJson, saveJson } from '../../customer/services/local-store';

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'byo-install-dismissed';
const WEEK = 7 * 24 * 3600 * 1000;

/**
 * PWA: "Add to Home Screen" (install), naya version aane par update, internet gaya ya nahi, aur har page ke liye
 * sahi app naam / start page (customer ke liye uska hotel + table, staff ke liye counter).
 */
@Injectable({ providedIn: 'root' })
export class PwaService {
  private readonly sw = inject(SwUpdate, { optional: true });

  readonly online = signal(typeof navigator === 'undefined' ? true : navigator.onLine);
  readonly updateReady = signal(false);
  private readonly installEvent = signal<InstallPromptEvent | null>(null);
  private readonly dismissedAt = signal<number>(loadJson<number>(DISMISS_KEY, 0));

  readonly standalone =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
  /** iPhone / iPad: Safari me install ka button nahi hota, sirf Share -> Add to Home Screen */
  readonly isIos = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);
  readonly installed = signal(this.standalone);

  readonly canInstall = computed(
    () => !this.installed() && Date.now() - this.dismissedAt() > WEEK && (this.installEvent() !== null || this.isIos),
  );
  /** Browser ka apna install prompt mil sakta hai (Android / Chrome) */
  readonly hasNativePrompt = computed(() => this.installEvent() !== null);

  constructor() {
    if (typeof window === 'undefined') return;
    window.addEventListener('online', () => this.online.set(true));
    window.addEventListener('offline', () => this.online.set(false));
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.installEvent.set(e as InstallPromptEvent);
    });
    window.addEventListener('appinstalled', () => { this.installed.set(true); this.installEvent.set(null); });

    if (this.sw?.isEnabled) {
      this.sw.versionUpdates.pipe(filter((e) => e.type === 'VERSION_READY')).subscribe(() => this.updateReady.set(true));
      // Cached app files got evicted/corrupted: the old version can't run any more, a reload fetches a fresh one
      this.sw.unrecoverable.subscribe(() => document.location.reload());
      // Long-open screens (counter/kitchen tablets) bhi har ghante naya version check karein
      setInterval(() => { if (!document.hidden) void this.sw!.checkForUpdate().catch(() => undefined); }, 60 * 60_000);
      // App dubara khulne par naya version dhoondo
      document.addEventListener('visibilitychange', () => { if (!document.hidden) void this.sw!.checkForUpdate().catch(() => undefined); });
    }
  }

  async install(): Promise<void> {
    const e = this.installEvent();
    if (!e) return;
    await e.prompt();
    const choice = await e.userChoice;
    this.installEvent.set(null);
    if (choice.outcome === 'dismissed') this.dismissInstall();
  }

  dismissInstall(): void {
    const now = Date.now();
    this.dismissedAt.set(now);
    saveJson(DISMISS_KEY, now);
  }

  async applyUpdate(): Promise<void> {
    try { await this.sw?.activateUpdate(); } catch { /* reload anyway */ }
    document.location.reload();
  }

  /**
   * Install hone par app is naam se banega aur isi page par khulega.
   * Customer: /h/<hotel>?t=<table>&k=<secret>.  Staff: /staff/counter.
   */
  setManifest(opts: { name: string; shortName: string; startPath: string; orientation?: 'portrait' | 'any' }): void {
    if (typeof document === 'undefined') return;
    const link = document.getElementById('app-manifest') as HTMLLinkElement | null;
    if (!link) return;
    const origin = location.origin;
    const icon = (f: string) => `${origin}${new URL(document.baseURI).pathname}icons/${f}`;
    const manifest = {
      name: opts.name,
      short_name: opts.shortName.slice(0, 12),
      description: 'Scan, order and pay at your table.',
      id: `${origin}${opts.startPath.split('?')[0]}`,
      start_url: `${origin}${opts.startPath}`,
      scope: `${origin}/`,
      display: 'standalone',
      // Guest ordering is a phone flow (portrait); staff use tablets/laptops in landscape too
      orientation: opts.orientation ?? 'portrait',
      background_color: '#0c3530',
      theme_color: '#0c3530',
      icons: [
        { src: icon('icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: icon('icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: icon('icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    };
    const old = link.dataset['blob'];
    const url = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' }));
    link.href = url;
    link.dataset['blob'] = url;
    if (old) URL.revokeObjectURL(old);
  }
}
