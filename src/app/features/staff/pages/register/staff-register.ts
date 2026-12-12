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

  readonly form = signal({ hotel_name: '', phone_number: '', hotel_address: '', owner_name: '', email: '', password: '' });
  readonly loading = signal(false);
  readonly error = signal('');

  set(key: keyof ReturnType<typeof this.form>, v: string): void {
    this.form.update((f) => ({ ...f, [key]: v }));
  }

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.loading()) return;
    const f = this.form();
    if (Object.values(f).some((v) => !v.trim())) { this.error.set('Please fill in every field.'); return; }
    if (f.password.length < 8) { this.error.set('Password must be at least 8 characters.'); return; }
    this.loading.set(true);
    this.error.set('');
    try {
      await this.session.registerHotel(f);
      this.router.navigate(['/staff/admin/menu']);
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
}
