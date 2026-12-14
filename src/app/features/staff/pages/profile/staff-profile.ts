import { Component, inject, signal } from '@angular/core';
import { StaffSession } from '../../services/staff-session';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

@Component({
  selector: 'app-staff-profile',
  host: { class: 'flex flex-1 flex-col' },
  template: `
    <main class="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
      <h1 class="text-3xl font-extrabold">My Profile & Password</h1>
      <p class="mt-1 text-muted">{{ session.user()?.email }} &middot; Role: <b class="uppercase">{{ session.user()?.role }}</b></p>

      <form (submit)="saveName($event)" class="mt-6 space-y-4 rounded-3xl border border-line bg-white p-6">
        <h2 class="font-display text-lg font-extrabold">Profile Details</h2>
        <label class="block">
          <span class="text-sm font-semibold">Full Name</span>
          <input type="text" [value]="name()" (input)="name.set($any($event.target).value)" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700" />
        </label>
        <button type="submit" [disabled]="savingName()" class="h-11 rounded-2xl bg-forest-900 px-6 text-sm font-bold text-white hover:bg-forest-800 disabled:opacity-60">Save Name</button>
      </form>

      <form (submit)="savePassword($event)" class="mt-6 space-y-4 rounded-3xl border border-line bg-white p-6">
        <h2 class="font-display text-lg font-extrabold">Change Password</h2>
        <label class="block">
          <span class="text-sm font-semibold">Current Password</span>
          <input type="password" [value]="curPwd()" (input)="curPwd.set($any($event.target).value)" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
        </label>
        <label class="block">
          <span class="text-sm font-semibold">New Password (min 8 chars)</span>
          <input type="password" [value]="newPwd()" (input)="newPwd.set($any($event.target).value)" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
        </label>
        <button type="submit" [disabled]="savingPwd()" class="h-11 rounded-2xl bg-marigold-400 px-6 font-display text-sm font-extrabold text-forest-950 hover:bg-marigold-300 disabled:opacity-60">Update Password</button>
      </form>
    </main>
  `,
})
export class StaffProfile {
  readonly session = inject(StaffSession);
  private readonly notify = inject(NotificationService);

  readonly name = signal(this.session.user()?.name ?? '');
  readonly savingName = signal(false);
  readonly curPwd = signal('');
  readonly newPwd = signal('');
  readonly savingPwd = signal(false);

  async saveName(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.name().trim() || this.savingName()) return;
    this.savingName.set(true);
    try {
      await this.session.updateProfile(this.name().trim());
      this.notify.success('Profile updated.');
    } catch (err) {
      this.notify.error((err as Error).message);
    } finally {
      this.savingName.set(false);
    }
  }

  async savePassword(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.curPwd() || this.newPwd().length < 8) {
      this.notify.warning('Enter current password and at least 8 characters for the new password.');
      return;
    }
    this.savingPwd.set(true);
    try {
      await this.session.changePassword(this.curPwd(), this.newPwd());
      this.curPwd.set('');
      this.newPwd.set('');
      this.notify.success('Password changed successfully.');
    } catch (err) {
      this.notify.error((err as Error).message);
    } finally {
      this.savingPwd.set(false);
    }
  }
}
