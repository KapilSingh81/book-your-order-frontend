import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StaffSession } from '../../services/staff-session';
import { MapPicker } from '../../../shared/components/map-picker/map-picker';
import { PlatformService } from '../../../shared/services/platform.service';
import { LanguageService } from '../../../shared/services/language.service';
import { AnalyticsService } from '../../../shared/services/analytics.service';

@Component({
  selector: 'app-staff-register',
  imports: [RouterLink, MapPicker],
  templateUrl: './staff-register.html',
})
export class StaffRegister {
  readonly platform = inject(PlatformService);
  readonly lang = inject(LanguageService);
  private readonly session = inject(StaffSession);
  private readonly router = inject(Router);
  private readonly analytics = inject(AnalyticsService);

  readonly form = signal({
    hotel_name: '', phone_number: '', whatsapp_number: '', hotel_address: '', city: '',
    owner_name: '', email: '', password: '', latitude: '', longitude: '',
  });
  readonly loading = signal(false);
  readonly error = signal('');
  readonly logoPreview = signal('');
  readonly coverPreview = signal('');
  private logoFile: File | null = null;
  private coverFile: File | null = null;

  set(key: keyof ReturnType<typeof this.form>, v: string): void {
    this.form.update((f) => ({ ...f, [key]: v }));
  }

  onLocationPicked(pos: { lat: string; lng: string }): void {
    this.form.update((f) => ({ ...f, latitude: pos.lat, longitude: pos.lng }));
  }

  pickFile(kind: 'logo' | 'cover', e: Event): void {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      this.error.set('Choose an image under 2 MB.');
      return;
    }
    const url = URL.createObjectURL(file);
    if (kind === 'logo') {
      if (this.logoPreview()) URL.revokeObjectURL(this.logoPreview());
      this.logoFile = file;
      this.logoPreview.set(url);
    } else {
      if (this.coverPreview()) URL.revokeObjectURL(this.coverPreview());
      this.coverFile = file;
      this.coverPreview.set(url);
    }
  }

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.loading()) return;
    const f = this.form();
    if (!f.hotel_name.trim() || !f.phone_number.trim() || !f.hotel_address.trim() || !f.owner_name.trim() || !f.email.trim() || !f.password) {
      this.error.set('Please fill in all required fields.');
      return;
    }
    if (f.password.length < 8) { this.error.set('Password must be at least 8 characters.'); return; }
    this.loading.set(true);
    this.error.set('');
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(f)) {
        if (v !== undefined && v !== null && String(v).trim() !== '') fd.append(k, String(v).trim());
      }
      if (this.logoFile) fd.append('logo', this.logoFile);
      if (this.coverFile) fd.append('cover_image', this.coverFile);
      await this.session.registerHotel(fd);
      this.analytics.track('signup_completed', { city: f.city.trim() || 'unspecified' });
      this.router.navigate(['/staff/admin/dashboard']);
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
}
