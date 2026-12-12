import { Component, inject, signal } from '@angular/core';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { Hotel } from '../../../customer/data/menu.data';

@Component({
  selector: 'app-hotel-admin',
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './hotel-admin.html',
})
export class HotelAdmin {
  readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);
  readonly hotel = this.menu.hotel;
  readonly saving = signal(false);

  private async save(patch: Partial<Hotel>, logo?: File | null, done = 'Hotel details saved.'): Promise<void> {
    this.saving.set(true);
    try {
      await this.menu.updateHotel(patch, logo);
      this.notify.success(done, 'Saved');
    } catch (e) {
      this.notify.error((e as Error).message, 'Could not save');
      await this.menu.refresh();
    } finally {
      this.saving.set(false);
    }
  }

  readonly locating = signal(false);
  readonly modes: { id: Hotel['geoMode']; label: string; hint: string }[] = [
    { id: 'off', label: 'Off', hint: 'Anyone with the QR link can order.' },
    { id: 'warn', label: 'Flag', hint: 'Order comes in, but a red "Outside hotel" tag shows on the ticket so you can remove it.' },
    { id: 'block', label: 'Block', hint: 'Orders from outside the hotel are refused. Guests must allow location.' },
  ];

  /** Owner hotel ke andar khade ho kar dabaye: wahi hotel ka centre ban jata hai */
  useMyLocation(): void {
    if (!('geolocation' in navigator)) { this.notify.warning('This browser cannot share location.', 'Location'); return; }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition(
      (p) => { this.locating.set(false); void this.save({ lat: Number(p.coords.latitude.toFixed(6)), lng: Number(p.coords.longitude.toFixed(6)) }, null, 'Hotel location saved.'); },
      () => { this.locating.set(false); this.notify.warning('Allow location access for this site and try again.', 'Location blocked'); },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  }
  setMode(m: Hotel['geoMode']): void { void this.save({ geoMode: m }, null, 'Location check updated.'); }
  setRadius(v: string): void {
    const n = Math.round(Number(v));
    if (n >= 30 && n <= 5000) void this.save({ geoRadius: n }, null, 'Radius saved.');
    else this.notify.warning('Radius must be between 30 and 5000 metres.', 'Check the radius');
  }

  set(key: keyof Hotel, v: string): void {
    void this.save({ [key]: v });
  }

  setTax(v: string): void {
    const n = Number(v.replace(/[^\d.]/g, ''));
    if (Number.isFinite(n) && n >= 0 && n <= 40) void this.save({ taxRate: n / 100 });
    else this.notify.warning('GST must be between 0 and 40.', 'Check the GST');
  }

  setWebsite(v: string): void {
    const t = v.trim();
    void this.save({ website: t && !/^https?:\/\//i.test(t) ? `https://${t}` : t });
  }

  setLogo(e: Event): void {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    input.value = '';
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { this.notify.warning('Choose an image under 2 MB.', 'Logo too big'); return; }
    void this.save({}, f, 'Logo updated.');
  }
}
