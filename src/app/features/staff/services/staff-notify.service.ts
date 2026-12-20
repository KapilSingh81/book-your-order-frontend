import { Injectable, computed, inject, signal } from '@angular/core';
import { SwPush } from '@angular/service-worker';
import { firstValueFrom, of, timeout } from 'rxjs';
import { HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../shared/CONSTANT/API_CONSTANT';

/**
 * Staff ke phone / laptop par notification, app band ho ya screen lock ho tab bhi (Web Push).
 * Sirf installed / HTTPS build me chalta hai (service worker chahiye). Dev me in-tab chime + toast hi chalte hain.
 */
@Injectable({ providedIn: 'root' })
export class StaffNotifyService {
  private readonly push = inject(SwPush, { optional: true });
  private readonly api = inject(HttpService);

  readonly supported = !!this.push?.isEnabled && typeof Notification !== 'undefined';
  readonly permission = signal<NotificationPermission>(typeof Notification === 'undefined' ? 'denied' : Notification.permission);
  readonly enabled = signal(false);
  readonly busy = signal(false);
  readonly blocked = computed(() => this.permission() === 'denied');

  /** Login ke baad: permission pehle se mili hui hai to is device ko dobara server par pakka kar do */
  async init(): Promise<void> {
    if (!this.supported) return;
    try {
      const sub = await this.currentSubscription();
      if (sub && Notification.permission === 'granted') {
        await this.api.post(API_CONSTANT.pushSubscribe, { subscription: sub.toJSON() });
        this.enabled.set(true);
      } else {
        this.enabled.set(false);
      }
    } catch { /* offline: baad me dobara try hoga */ }
  }

  async enable(): Promise<void> {
    if (!this.supported) throw new Error('Notifications work in the installed app on https. Open the published site and add it to your home screen.');
    this.busy.set(true);
    try {
      const { publicKey } = await this.api.get<{ publicKey: string }>(API_CONSTANT.pushKey);
      if (!publicKey) throw new Error('Notifications are not set up on the server yet (VAPID keys missing).');
      const sub = await this.push!.requestSubscription({ serverPublicKey: publicKey });
      this.permission.set(Notification.permission);
      await this.api.post(API_CONSTANT.pushSubscribe, { subscription: sub.toJSON() });
      this.enabled.set(true);
    } catch (e) {
      this.permission.set(Notification.permission);
      if (Notification.permission === 'denied') throw new Error('Notifications are blocked. Allow them in the browser or phone settings for this site.');
      throw e;
    } finally {
      this.busy.set(false);
    }
  }

  /**
   * Turn off push for this device: tell the server (best effort) and always unsubscribe locally,
   * so a failed API call never leaves the device receiving another user's orders.
   */
  async disable(): Promise<void> {
    if (!this.supported) { this.enabled.set(false); return; }
    this.busy.set(true);
    try {
      const sub = await this.currentSubscription();
      if (sub) {
        try { await this.api.post(API_CONSTANT.pushUnsubscribe, { endpoint: sub.endpoint }); } catch { /* server prunes dead endpoints */ }
        await sub.unsubscribe();
      }
      this.enabled.set(false);
    } finally {
      this.busy.set(false);
    }
  }

  /** Forced logout (session expired / other tab): no auth left for the API, just drop the browser subscription. */
  async unsubscribeLocal(): Promise<void> {
    if (!this.supported) return;
    try {
      const sub = await this.currentSubscription();
      if (sub) await sub.unsubscribe();
    } catch { /* ignore */ }
    this.enabled.set(false);
  }

  private currentSubscription(): Promise<PushSubscription | null> {
    return firstValueFrom(this.push!.subscription.pipe(timeout({ first: 4000, with: () => of(null) })));
  }

  private flashTimer: ReturnType<typeof setInterval> | null = null;
  private baseTitle = '';

  /** Tab chhupa ho to title blink kare ("(1) New order") aur phone vibrate kare */
  attention(text: string): void {
    try { navigator.vibrate?.([200, 100, 200]); } catch { /* not supported */ }
    if (!document.hidden || this.flashTimer) return;
    this.baseTitle = document.title;
    let on = false;
    this.flashTimer = setInterval(() => {
      on = !on;
      document.title = on ? `🔔 ${text}` : this.baseTitle;
      if (!document.hidden) this.stopFlash();
    }, 1000);
  }

  private stopFlash(): void {
    if (this.flashTimer) clearInterval(this.flashTimer);
    this.flashTimer = null;
    if (this.baseTitle) document.title = this.baseTitle;
  }
}
