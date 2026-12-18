import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { PlatformService } from '../../services/platform.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-guide',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-paper text-ink">
      <header class="border-b border-line bg-white">
        <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-8">
          <a routerLink="/" class="font-display text-lg font-extrabold text-forest-900"><i class="fa-solid fa-arrow-left mr-2"></i>{{ platform.brandName() }}</a>
          <button type="button" (click)="lang.toggle()" class="h-10 rounded-full bg-marigold-400 px-4 text-xs font-extrabold text-forest-950">
            {{ lang.lang() === 'en' ? 'हिंदी में पढ़ें' : 'Read in English' }}
          </button>
        </div>
      </header>

      <main class="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8">
        <div>
          <h1 class="font-display text-3xl font-extrabold sm:text-4xl">
            {{ lang.t('How ' + platform.brandName() + ' Works', platform.brandName() + ' कैसे काम करता है') }}
          </h1>
          <p class="mt-2 text-muted">
            {{ lang.t('Complete step-by-step guide for Customers and Restaurant Staff.', 'ग्राहकों और होटल स्टाफ के लिए पूरा स्टेप-बाय-स्टेप गाइड।') }}
          </p>
        </div>

        @for (sec of platform.guideSections(); track sec.title_en) {
          <section class="rounded-3xl border border-line bg-white p-6">
            <h2 class="font-display text-xl font-extrabold text-forest-900">
              <i class="fa-solid {{ sec.icon || 'fa-circle-info' }} mr-2 text-marigold-500"></i>
              {{ lang.lang() === 'hi' ? (sec.title_hi || sec.title_en) : sec.title_en }}
            </h2>
            <ol class="mt-4 space-y-3 text-sm leading-relaxed">
              @for (item of sec.items; track $index; let i = $index) {
                <li>
                  <b>{{ i + 1 }}. {{ lang.lang() === 'hi' ? (item.title_hi || item.title_en) : item.title_en }}</b>
                  {{ lang.lang() === 'hi' ? (item.text_hi || item.text_en) : item.text_en }}
                </li>
              }
            </ol>
          </section>
        }
      </main>
    </div>
  `,
})
export class GuidePage implements OnInit {
  readonly lang = inject(LanguageService);
  readonly platform = inject(PlatformService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'User Guide (EN / हिंदी) | Book Your Order',
      description: 'Complete English and Hindi step-by-step guide for dining customers and restaurant staff on Book Your Order.',
      path: '/guide',
    });
  }
}
