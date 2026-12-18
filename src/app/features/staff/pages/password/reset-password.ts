import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { PlatformService } from '../../../shared/services/platform.service';

/**
 * /staff/forgot-password : email daalo, reset link maango.
 * /staff/reset-password#<token> : link se naya password. Token # ke baad hai, isliye server log ya referrer me nahi jata.
 */
@Component({
  selector: 'app-reset-password',
  imports: [RouterLink],
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  readonly lang = inject(LanguageService);
  readonly platform = inject(PlatformService);
  private readonly api = inject(HttpService);
  private readonly route = inject(ActivatedRoute);

  readonly choosing = this.route.snapshot.routeConfig?.path === 'reset-password';
  private readonly token = this.route.snapshot.fragment ?? '';

  readonly email = signal('');
  readonly password = signal('');
  readonly again = signal('');
  readonly show = signal(false);
  readonly busy = signal(false);
  readonly error = signal(this.choosing && !this.token ? 'This link is not complete. Open it again from the message, or ask for a new one.' : '');
  readonly state = signal<'form' | 'sent' | 'no-email' | 'changed'>('form');

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.busy()) return;
    if (this.choosing) {
      if (this.password().length < 8) { this.error.set('The password must be at least 8 characters.'); return; }
      if (this.password() !== this.again()) { this.error.set('The two passwords do not match.'); return; }
    } else if (!this.email().trim()) { this.error.set('Enter your email.'); return; }

    this.busy.set(true);
    this.error.set('');
    try {
      if (this.choosing) {
        await this.api.post(API_CONSTANT.resetPassword, { token: this.token, new_password: this.password() });
        this.state.set('changed');
      } else {
        const r = await this.api.post<{ emailed: boolean }>(API_CONSTANT.forgotPassword, { email: this.email().trim() });
        this.state.set(r.emailed ? 'sent' : 'no-email');
      }
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
}
