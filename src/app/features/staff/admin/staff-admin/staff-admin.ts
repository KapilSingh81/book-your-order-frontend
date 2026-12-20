import { Component, computed, inject, signal } from '@angular/core';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../../shared/CONSTANT/API_CONSTANT';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';
import { StaffSession } from '../../services/staff-session';

interface Role { id: number; name: string }
const ASSIGNABLE_ROLES = ['counter', 'kitchen'];
interface StaffRow { pk_staff_id: number; staff_name: string; email: string; fk_role_id: number; status: boolean; phone: string | null }

/** Owner yahan counter / kitchen ke login banata hai */
@Component({
  selector: 'app-staff-admin',
  host: { class: 'flex flex-1 flex-col' },
  templateUrl: './staff-admin.html',
})
export class StaffAdmin {
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);
  readonly session = inject(StaffSession);

  readonly roles = signal<Role[]>([]);
  /** Owners can't be created or changed here - the backend only allows assigning counter / kitchen. */
  readonly assignableRoles = computed(() => this.roles().filter((r) => ASSIGNABLE_ROLES.includes(r.name.toLowerCase())));
  readonly staff = signal<StaffRow[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');

  readonly name = signal('');
  readonly email = signal('');
  readonly password = signal('');
  readonly roleId = signal(0);
  readonly phone = signal('');

  readonly editId = signal<number | null>(null);
  readonly editPhone = signal('');
  readonly editPassword = signal('');

  constructor() { void this.load(); }

  roleName(id: number): string { return this.roles().find((r) => r.id === id)?.name ?? ''; }
  isSelf(s: StaffRow): boolean { return s.pk_staff_id === this.session.user()?.id; }

  private async load(): Promise<void> {
    try {
      const [roles, staff] = await Promise.all([
        this.api.get<Role[]>(API_CONSTANT.roleList),
        this.api.get<StaffRow[]>(API_CONSTANT.staffList),
      ]);
      this.roles.set(roles);
      this.staff.set(staff);
      if (!this.assignableRoles().some((r) => r.id === this.roleId())) this.roleId.set(this.assignableRoles().find((r) => r.name.toLowerCase() === 'counter')?.id ?? this.assignableRoles()[0]?.id ?? 0);
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.loading.set(false);
    }
  }

  async add(): Promise<void> {
    if (this.saving()) return;
    if (!this.name().trim() || !this.email().trim() || this.password().length < 8) {
      this.error.set('Enter a name, an email and a password of at least 8 characters.');
      return;
    }
    this.saving.set(true);
    this.error.set('');
    try {
      await this.api.post(API_CONSTANT.staffCreate, {
        staff_name: this.name().trim(), email: this.email().trim(), password: this.password(), fk_role_id: this.roleId(), phone: this.phone().trim(),
      });
      this.name.set(''); this.email.set(''); this.password.set(''); this.phone.set('');
      this.notify.success('They can sign in now.', 'Staff added');
      await this.load();
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.saving.set(false);
    }
  }

  edit(s: StaffRow): void {
    this.editId.set(this.editId() === s.pk_staff_id ? null : s.pk_staff_id);
    this.editPhone.set(s.phone ?? '');
    this.editPassword.set('');
  }

  async saveEdit(s: StaffRow): Promise<void> {
    if (this.saving()) return;
    const password = this.editPassword();
    if (password && password.length < 8) { this.notify.error('The password must be at least 8 characters.'); return; }
    this.saving.set(true);
    try {
      await this.api.put(apiUrl(API_CONSTANT.staffUpdate, { id: s.pk_staff_id }), {
        staff_name: s.staff_name, phone: this.editPhone().trim(), ...(password ? { password } : {}),
      });
      this.notify.success(password ? `${s.staff_name} must sign in again with the new password.` : 'Phone number saved.', 'Saved');
      this.editId.set(null);
      await this.load();
    } catch (e) {
      this.notify.error((e as Error).message);
    } finally {
      this.saving.set(false);
    }
  }

  async toggle(s: StaffRow): Promise<void> {
    try {
      await this.api.put(apiUrl(API_CONSTANT.staffUpdate, { id: s.pk_staff_id }), { staff_name: s.staff_name, status: !s.status });
      await this.load();
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }

  async remove(s: StaffRow): Promise<void> {
    if (!window.confirm(`Remove ${s.staff_name}? They will not be able to sign in.`)) return;
    try {
      await this.api.delete(apiUrl(API_CONSTANT.staffDelete, { id: s.pk_staff_id }));
      await this.load();
    } catch (e) {
      this.notify.error((e as Error).message);
    }
  }
}
