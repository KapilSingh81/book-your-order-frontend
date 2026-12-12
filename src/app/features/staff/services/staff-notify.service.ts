import { Injectable, computed, inject, signal } from '@angular/core';
import { SwPush } from '@angular/service-worker';
import { firstValueFrom } from 'rxjs';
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
      const sub = await firstValueFrom(this.push!.subscription);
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

  async disable(): Promise<void> {
    this.busy.set(true);
    try {
      const sub = await firstValueFrom(this.push!.subscription);
      if (sub) {
        await this.api.post(API_CONSTANT.pushUnsubscribe, { endpoint: sub.endpoint });
        await sub.unsubscribe();
      }
      this.enabled.set(false);
    } finally {
      this.busy.set(false);
    }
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
