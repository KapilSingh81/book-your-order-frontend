import { Component, OnInit, inject, signal } from '@angular/core';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { DEFAULT_CONTENT, DEFAULT_THEME, Hotel, HotelTheme, OrderStage, PayMethod, PortalContent } from '../../../customer/data/menu.data';
import { MapPicker } from '../../../shared/components/map-picker/map-picker';
import { PlatformService } from '../../../shared/services/platform.service';

@Component({
  selector: 'app-hotel-admin',
  imports: [MapPicker],
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './hotel-admin.html',
})
export class HotelAdmin implements OnInit {
  readonly menu = inject(MenuService);
  readonly platform = inject(PlatformService);
  private readonly notify = inject(NotificationService);
  readonly hotel = this.menu.hotel;
  readonly saving = signal(false);
  readonly tab = signal<'info' | 'stages' | 'portal' | 'payments'>('info');

  // Dynamic stages builder state
  readonly newStage = signal({ label: '', hint: '', icon: 'fa-circle-dot', color: 'sky', customer_editable: false });
  readonly newMethod = signal({ method_name: '', hint: '', icon: 'fa-wallet' });
  readonly allMethods = signal<PayMethod[]>([]);

  readonly stageColors = ['neutral', 'amber', 'sky', 'forest', 'emerald', 'rose'];
  readonly stageIcons = ['fa-paper-plane', 'fa-check-double', 'fa-fire-burner', 'fa-bell-concierge', 'fa-plate-wheat', 'fa-utensils', 'fa-truck-fast', 'fa-circle-dot'];

  readonly locating = signal(false);
  readonly modes: { id: Hotel['geoMode']; label: string; hint: string }[] = [
    { id: 'off', label: 'Off', hint: 'Anyone with the QR link can order.' },
    { id: 'warn', label: 'Flag', hint: 'Order comes in, but a red "Outside hotel" tag shows on the ticket so you can remove it.' },
    { id: 'block', label: 'Block', hint: 'Orders from outside the hotel are refused. Guests must allow location.' },
  ];

  ngOnInit(): void {
    void this.loadPayMethods();
  }

  async loadPayMethods(): Promise<void> {
    try {
      this.allMethods.set(await this.menu.fetchAllPayMethods());
    } catch { /* ignore */ }
  }

  private async save(patch: Partial<Hotel>, logo?: File | null, cover?: File | null, done = 'Hotel details saved.'): Promise<void> {
    this.saving.set(true);
    try {
      await this.menu.updateHotel(patch, logo, cover);
      this.notify.success(done, 'Saved');
    } catch (e) {
      this.notify.error((e as Error).message, 'Could not save');
      await this.menu.refresh();
    } finally {
      this.saving.set(false);
    }
  }

  useMyLocation(): void {
    if (!('geolocation' in navigator)) { this.notify.warning('This browser cannot share location.', 'Location'); return; }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition(
      (p) => { this.locating.set(false); void this.save({ lat: Number(p.coords.latitude.toFixed(6)), lng: Number(p.coords.longitude.toFixed(6)) }, null, null, 'Hotel location saved.'); },
      () => { this.locating.set(false); this.notify.warning('Allow location access for this site and try again.', 'Location blocked'); },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  }

  setMode(m: Hotel['geoMode']): void { void this.save({ geoMode: m }, null, null, 'Location check updated.'); }
  setRadius(v: string): void {
    const n = Math.round(Number(v));
    if (n >= 30 && n <= 5000) void this.save({ geoRadius: n }, null, null, 'Radius saved.');
    else this.notify.warning('Radius must be between 30 and 5000 metres.', 'Check the radius');
  }

  set(key: keyof Hotel, v: string | boolean): void {
    void this.save({ [key]: v });
  }

  setCurrency(code: string): void {
    const found = this.platform.currencies().find((c) => c.code === code);
    void this.save({ currencyCode: code, currencySymbol: found?.symbol || this.hotel().currencySymbol }, null, null, 'Currency updated.');
  }

  setRating(v: string): void {
    const n = Number(v);
    if (Number.isFinite(n) && n >= 1 && n <= 5) void this.save({ googleRating: Math.round(n * 10) / 10 }, null, null, 'Rating updated.');
    else this.notify.warning('Rating must be between 1.0 and 5.0.', 'Check rating');
  }

  onLocationPicked(pos: { lat: string; lng: string }): void {
    if (!pos.lat && !pos.lng) {
      void this.save({ lat: null, lng: null }, null, null, 'Hotel location cleared.');
      return;
    }
    const la = Number(pos.lat), lo = Number(pos.lng);
    if (Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) {
      void this.save({ lat: la, lng: lo }, null, null, 'Hotel location saved.');
    } else {
      this.notify.warning('Enter valid latitude (-90..90) and longitude (-180..180).', 'Invalid coordinates');
    }
  }

  setTax(v: string): void {
    const n = Number(v.replace(/[^\d.]/g, ''));
    if (Number.isFinite(n) && n >= 0 && n <= 40) void this.save({ taxRate: n / 100 });
    else this.notify.warning('Tax must be between 0 and 40%.', 'Check the tax');
  }

  setServiceCharge(v: string): void {
    const n = Number(v.replace(/[^\d.]/g, ''));
    if (Number.isFinite(n) && n >= 0 && n <= 25) void this.save({ serviceChargeRate: n / 100 });
    else this.notify.warning('Service charge must be between 0 and 25%.', 'Check service charge');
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
    void this.save({}, f, null, 'Logo updated.');
  }

  setCover(e: Event): void {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    input.value = '';
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { this.notify.warning('Choose an image under 2 MB.', 'Image too big'); return; }
    void this.save({}, null, f, 'Cover image updated.');
  }

  // ---------- Dynamic Theme ----------
  setTheme(key: keyof HotelTheme, value: string): void {
    void this.save({ theme: { ...this.hotel().theme, [key]: value } }, null, null, 'Theme updated.');
  }
  resetTheme(): void {
    void this.save({ theme: { ...DEFAULT_THEME } }, null, null, 'Theme reset to default.');
  }

  // ---------- Dynamic Portal Content ----------
  setContent<K extends keyof PortalContent>(key: K, value: PortalContent[K]): void {
    void this.save({ content: { ...this.hotel().content, [key]: value } }, null, null, 'Portal content updated.');
  }
  updateStep(index: number, field: 'title' | 'text' | 'icon', value: string): void {
    const steps = this.hotel().content.howSteps.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    this.setContent('howSteps', steps);
  }
  addStep(): void {
    const steps = [...this.hotel().content.howSteps, { icon: 'fa-circle-check', title: 'New step', text: 'Describe this step for your guests.' }];
    this.setContent('howSteps', steps);
  }
  removeStep(index: number): void {
    const steps = this.hotel().content.howSteps.filter((_, i) => i !== index);
    if (steps.length) this.setContent('howSteps', steps);
  }
  resetContent(): void {
    void this.save({ content: { ...DEFAULT_CONTENT } }, null, null, 'Portal text reset to default.');
  }

  // ---------- Dynamic Order Stages ----------
  setNewStage<K extends keyof ReturnType<typeof this.newStage>>(k: K, v: ReturnType<typeof this.newStage>[K]): void {
    this.newStage.update((s) => ({ ...s, [k]: v }));
  }

  async addStage(e: Event): Promise<void> {
    e.preventDefault();
    const s = this.newStage();
    if (!s.label.trim()) return;
    try {
      await this.menu.createStage(s);
      this.newStage.set({ label: '', hint: '', icon: 'fa-circle-dot', color: 'sky', customer_editable: false });
      this.notify.success('Order stage added.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async patchStage(st: OrderStage, patch: Partial<OrderStage>): Promise<void> {
    try {
      await this.menu.updateStage(st.id, patch);
      this.notify.success('Stage updated.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async moveStage(index: number, dir: -1 | 1): Promise<void> {
    const list = [...this.menu.allStages()];
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    try {
      await this.menu.reorderStages(list.map((x) => x.id));
      this.notify.success('Stage order updated.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async removeStage(st: OrderStage): Promise<void> {
    if (!window.confirm(`Delete stage "${st.label}"?`)) return;
    try {
      await this.menu.deleteStage(st.id);
      this.notify.success('Stage deleted.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  // ---------- Dynamic Payment Methods ----------
  setNewMethod(k: 'method_name' | 'hint' | 'icon', v: string): void {
    this.newMethod.update((m) => ({ ...m, [k]: v }));
  }

  async addMethod(e: Event): Promise<void> {
    e.preventDefault();
    const m = this.newMethod();
    if (!m.method_name.trim()) return;
    try {
      await this.menu.createPayMethod(m);
      this.newMethod.set({ method_name: '', hint: '', icon: 'fa-wallet' });
      await this.loadPayMethods();
      this.notify.success('Payment method added.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async patchMethod(m: PayMethod, patch: { method_name?: string; hint?: string; status?: boolean }): Promise<void> {
    if (!m.pk_method_id) return;
    try {
      await this.menu.updatePayMethod(m.pk_method_id, patch);
      await this.loadPayMethods();
      this.notify.success('Payment method updated.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async removeMethod(m: PayMethod): Promise<void> {
    if (!m.pk_method_id || !window.confirm(`Delete "${m.label}"?`)) return;
    try {
      await this.menu.deletePayMethod(m.pk_method_id);
      await this.loadPayMethods();
      this.notify.success('Payment method removed.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }
}
