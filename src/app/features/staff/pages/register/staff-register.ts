import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StaffSession } from '../../services/staff-session';

@Component({
  selector: 'app-staff-register',
  imports: [RouterLink],
  templateUrl: './staff-register.html',
})
export class StaffRegister {
  private readonly session = inject(StaffSession);
  private readonly router = inject(Router);

  readonly form = signal({
    hotel_name: '', phone_number: '', whatsapp_number: '', hotel_address: '', city: '',
    owner_name: '', email: '', password: '', latitude: '', longitude: '',
  });
  readonly loading = signal(false);
  readonly locating = signal(false);
  readonly error = signal('');

  set(key: keyof ReturnType<typeof this.form>, v: string): void {
    this.form.update((f) => ({ ...f, [key]: v }));
  }

  useLocation(): void {
    if (!('geolocation' in navigator)) return;
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        this.locating.set(false);
        this.set('latitude', p.coords.latitude.toFixed(6));
        this.set('longitude', p.coords.longitude.toFixed(6));
      },
      () => { this.locating.set(false); },
      { enableHighAccuracy: true, timeout: 10000 },
    );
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
      await this.session.registerHotel(f);
      this.router.navigate(['/staff/admin/dashboard']);
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
}
