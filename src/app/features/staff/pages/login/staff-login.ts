import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StaffSession } from '../../services/staff-session';
import { PlatformService } from '../../../shared/services/platform.service';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-staff-login',
  imports: [RouterLink],
  templateUrl: './staff-login.html',
})
export class StaffLogin {
  readonly platform = inject(PlatformService);
  readonly lang = inject(LanguageService);
  private readonly session = inject(StaffSession);
  private readonly router = inject(Router);

  readonly email = signal('');
  readonly password = signal('');
  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');

  constructor() {
    // Pehle se login ho to seedha apni screen par
    void this.session.verify().then((ok) => { if (ok) this.goHome(); });
  }

  private goHome(): void {
    const role = this.session.user()?.role;
    if (role === 'super_admin') {
      this.router.navigate(['/super-admin/dashboard']);
      return;
    }
    this.router.navigate(['/staff', role === 'admin' ? 'admin' : role ?? 'counter']);
  }

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.loading()) return;
    if (!this.email().trim() || !this.password()) { this.error.set('Enter your email and password.'); return; }
    this.loading.set(true);
    this.error.set('');
    try {
      await this.session.login(this.email(), this.password());
      this.goHome();
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
}
