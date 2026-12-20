import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

interface SupportTicket {
  pk_ticket_id: number;
  ticket_no: string;
  subject: string;
  description: string;
  priority: string;
  status: string;
  admin_reply: string | null;
  createdAt: string;
}

@Component({
  selector: 'app-staff-support',
  imports: [DatePipe],
  host: { class: 'flex flex-1 flex-col' },
  template: `
    <main class="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
      <h1 class="text-3xl font-extrabold">Platform Support</h1>
      <p class="mt-1 text-muted">Raise a ticket for technical help, plan billing, or feature requests.</p>

      <form (submit)="submit($event)" class="mt-6 space-y-3 rounded-3xl border border-line bg-white p-6">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr]">
          <input type="text" required placeholder="Subject" [value]="subject()" (input)="subject.set($any($event.target).value)" class="h-11 rounded-2xl border border-line bg-paper px-4 text-sm outline-none" />
          <select [value]="priority()" (change)="priority.set($any($event.target).value)" class="h-11 rounded-2xl border border-line bg-paper px-3 text-sm font-semibold">
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>
        <textarea rows="3" required placeholder="Describe your issue or request..." [value]="desc()" (input)="desc.set($any($event.target).value)" class="w-full rounded-2xl border border-line bg-paper p-4 text-sm outline-none"></textarea>
        <button type="submit" [disabled]="saving()" class="h-11 rounded-2xl bg-forest-900 px-6 text-sm font-bold text-white hover:bg-forest-800">Submit Ticket</button>
      </form>

      <section class="mt-8 space-y-3">
        <h2 class="font-display text-xl font-extrabold">Your Tickets</h2>
        @for (t of list(); track t.pk_ticket_id) {
          <article class="rounded-2xl border border-line bg-white p-4 text-sm">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold">{{ t.ticket_no }} · {{ t.subject }}</span>
              <span class="rounded-full bg-paper px-3 py-0.5 text-xs font-bold uppercase">{{ t.status }}</span>
            </div>
            <p class="mt-1.5 text-muted">{{ t.description }}</p>
            @if (t.admin_reply) {
              <p class="mt-2 rounded-xl bg-forest-900/5 px-3 py-2 text-xs font-semibold text-forest-900">Admin Reply: {{ t.admin_reply }}</p>
            }
            <p class="mt-2 text-xs text-muted">{{ t.createdAt | date: 'd MMM y, h:mm a' }}</p>
          </article>
        } @empty {
          <p class="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-muted">No support tickets yet.</p>
        }
      </section>
    </main>
  `,
})
export class StaffSupport implements OnInit {
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);
  readonly list = signal<SupportTicket[]>([]);
  readonly subject = signal('');
  readonly desc = signal('');
  readonly priority = signal('medium');
  readonly saving = signal(false);

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try { this.list.set(await this.api.get<SupportTicket[]>(API_CONSTANT.supportList)); } catch { /* ignore */ }
  }

  async submit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.saving()) return;
    this.saving.set(true);
    try {
      await this.api.post(API_CONSTANT.supportCreate, { subject: this.subject(), description: this.desc(), priority: this.priority() });
      this.subject.set(''); this.desc.set('');
      this.notify.success('Support ticket created.');
      await this.load();
    } catch (err) {
      this.notify.error((err as Error).message);
    } finally {
      this.saving.set(false);
    }
  }
}
