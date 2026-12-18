import { Component, inject, signal } from '@angular/core';
import { HttpService } from '../../../shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../../shared/CONSTANT/API_CONSTANT';
import { LanguageService } from '../../../shared/services/language.service';
import { telLink } from '../../../shared/utils/tel-link';

interface Contact { id: number; name: string; role: string; phone: string }

/** Header ka phone button: counter, kitchen aur owner ek doosre ko ek tap me call karein */
@Component({
  selector: 'app-call-staff',
  host: { class: 'relative' },
  template: `
    <button type="button" (click)="toggle()" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" [attr.aria-label]="lang.t('Call staff', 'स्टाफ को कॉल करें')" [title]="lang.t('Call staff', 'स्टाफ को कॉल करें')" [attr.aria-expanded]="open()">
      <i class="fa-solid fa-phone"></i>
    </button>
    @if (open()) {
      <div class="fixed inset-0 z-40" (click)="open.set(false)" aria-hidden="true"></div>
      <div class="fixed inset-x-3 top-16 z-50 rounded-2xl bg-white p-2 text-ink shadow-2xl ring-1 ring-line sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-80">
        <p class="px-3 pb-1 pt-2 text-sm font-bold">{{ lang.t('Call staff', 'स्टाफ को कॉल करें') }}</p>
        @if (error()) { <p class="px-3 py-3 text-sm text-chili-600" role="alert">{{ error() }}</p> }
        <ul class="max-h-[60vh] overflow-y-auto">
          @for (c of list(); track c.id) {
            <li class="flex items-center justify-between gap-3 rounded-xl px-3 py-2">
              <span class="min-w-0"><span class="block truncate text-sm font-semibold">{{ c.name }}</span><span class="text-xs capitalize text-muted">{{ c.role }}</span></span>
              @if (c.phone) {
                <a [href]="tel(c.phone)" class="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-leaf px-4 text-sm font-bold text-white"><i class="fa-solid fa-phone text-xs"></i>{{ c.phone }}</a>
              } @else { <span class="shrink-0 text-xs text-muted">{{ lang.t('No number', 'नंबर नहीं है') }}</span> }
            </li>
          } @empty { @if (!error()) { <li class="px-3 py-4 text-sm text-muted">{{ loading() ? '...' : lang.t('No other staff yet.', 'अभी कोई और स्टाफ नहीं है।') }}</li> } }
        </ul>
        <p class="px-3 py-2 text-xs text-muted">{{ lang.t('The owner adds numbers on the Staff page. Guests never see them.', 'नंबर मालिक Staff पेज पर जोड़ते हैं। ग्राहकों को ये नहीं दिखते।') }}</p>
      </div>
    }
  `,
})
export class CallStaff {
  readonly lang = inject(LanguageService);
  private readonly api = inject(HttpService);
  readonly open = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly list = signal<Contact[]>([]);
  readonly tel = telLink;

  async toggle(): Promise<void> {
    this.open.set(!this.open());
    if (!this.open()) return;
    this.loading.set(true);
    this.error.set('');
    try {
      this.list.set(await this.api.get<Contact[]>(API_CONSTANT.staffContacts));
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
}
