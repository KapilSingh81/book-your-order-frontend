import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../../shared/CONSTANT/API_CONSTANT';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

interface ComplaintRow {
  pk_complaint_id: number;
  customer_name: string;
  customer_phone: string | null;
  category: string;
  rating: number | null;
  message: string;
  status: string;
  resolution_note: string | null;
  table?: { table_number: number } | null;
  createdAt: string;
}

@Component({
  selector: 'app-complaints-admin',
  imports: [DatePipe],
  host: { class: 'flex flex-1 flex-col' },
  template: `
    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
      <h1 class="text-3xl font-extrabold">Customer Complaints & Feedback</h1>
      <p class="mt-1 text-muted">Respond to guest feedback and resolve service issues.</p>

      <div class="mt-6 space-y-3">
        @for (c of list(); track c.pk_complaint_id) {
          <article class="rounded-3xl border border-line bg-white p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="font-display font-extrabold">{{ c.customer_name || 'Guest' }}</span>
                @if (c.table?.table_number) { <span class="rounded-full bg-paper px-2.5 py-0.5 text-xs font-bold">Table {{ c.table?.table_number }}</span> }
                <span class="rounded-full bg-marigold-300/35 px-2.5 py-0.5 text-xs font-bold capitalize">{{ c.category.replace('_', ' ') }}</span>
                @if (c.rating) { <span class="text-xs font-bold text-marigold-600">{{ c.rating }} ★</span> }
              </div>
              <select [value]="c.status" (change)="update(c, $any($event.target).value, c.resolution_note || '')" class="h-9 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                <option value="open">Open</option>
                <option value="in_review">In Review</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <p class="mt-2 text-sm">{{ c.message }}</p>
            <div class="mt-3 flex gap-2">
              <input type="text" placeholder="Write a resolution note..." [value]="c.resolution_note || ''" (change)="update(c, c.status, $any($event.target).value)" class="h-9 flex-1 rounded-xl border border-line bg-paper px-3 text-xs" />
              <span class="self-center text-xs text-muted">{{ c.createdAt | date: 'd MMM, h:mm a' }}</span>
            </div>
          </article>
        } @empty {
          <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No customer complaints yet.</p>
        }
      </div>
    </main>
  `,
})
export class ComplaintsAdmin implements OnInit {
  private readonly api = inject(HttpService);
  private readonly notify = inject(NotificationService);
  readonly list = signal<ComplaintRow[]>([]);

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    try { this.list.set(await this.api.get<ComplaintRow[]>(API_CONSTANT.complaintList)); } catch { /* ignore */ }
  }

  async update(c: ComplaintRow, status: string, resolution_note: string): Promise<void> {
    try {
      await this.api.patch(apiUrl(API_CONSTANT.complaintUpdate, { id: c.pk_complaint_id }), { status, resolution_note });
      this.notify.success('Complaint updated.');
      await this.load();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }
}
