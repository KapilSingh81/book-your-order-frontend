import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../../features/shared/services/language.service';
import { AnalyticsService } from '../../../features/shared/services/analytics.service';

@Component({
  selector: 'app-share-kit',
  template: `
    <section class="rounded-3xl border border-line bg-white p-6 sm:p-8" aria-labelledby="share-kit-title">
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div class="min-w-0">
          <span class="inline-flex items-center gap-2 rounded-full bg-marigold-300/40 px-3.5 py-1 text-xs font-extrabold text-forest-950">
            <i class="fa-solid fa-bullhorn text-marigold-600" aria-hidden="true"></i>
            {{ lang.t('Partner Growth & Referral Share Kit', 'पार्टनर ग्रोथ और रेफरल शेयर किट') }}
          </span>
          <h2 id="share-kit-title" class="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {{ lang.t(
              'Know a restaurant, café, or dhaba owner? Share Book Your Order in one click.',
              'क्या आप किसी रेस्तरां, कैफ़े या ढाबा मालिक को जानते हैं? 1 क्लिक में शेयर करें।'
            ) }}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            {{ lang.t(
              'Create a trackable referral link with your name or business tag and share it directly on WhatsApp, LinkedIn, or social groups.',
              'अपने नाम या बिज़नेस टैग के साथ रेफरल लिंक बनाएं और WhatsApp या सोशल मीडिया पर शेयर करें।'
            ) }}
          </p>

          <div class="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <label class="sr-only" for="ref-tag-input">Your name or referral tag</label>
            <input
              id="ref-tag-input"
              type="text"
              maxlength="40"
              [value]="refTag()"
              (input)="refTag.set($any($event.target).value)"
              placeholder="Your name or city (optional, e.g. jaipur-partner)"
              class="h-11 shrink-0 rounded-2xl border border-line bg-paper px-4 text-sm outline-none focus:border-forest-700 focus:bg-white sm:min-w-0 sm:flex-1 sm:shrink"
            />
            <button
              type="button"
              (click)="copyLink()"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-forest-900 px-5 text-sm font-bold text-white transition hover:bg-forest-800"
            >
              <i class="fa-solid" [class]="copied() ? 'fa-check' : 'fa-link'" aria-hidden="true"></i>
              {{ copied() ? lang.t('Copied!', 'कॉपी हो गया!') : lang.t('Copy Link', 'लिंक कॉपी करें') }}
            </button>
          </div>

          <p class="mt-2 truncate text-xs text-muted">{{ shareUrl() }}</p>
        </div>

        <div class="rounded-2xl border border-line bg-paper p-5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-muted">
            {{ lang.t('Instant Share Channels', 'तुरंत शेयर करें') }}
          </p>
          <div class="mt-3 grid grid-cols-2 gap-2.5">
            <a
              [href]="whatsappUrl()"
              target="_blank"
              rel="noopener noreferrer"
              (click)="trackShare('whatsapp')"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-4 text-xs font-extrabold text-white transition hover:opacity-90"
            >
              <i class="fa-brands fa-whatsapp text-base" aria-hidden="true"></i>
              WhatsApp
            </a>
            <a
              [href]="linkedinUrl()"
              target="_blank"
              rel="noopener noreferrer"
              (click)="trackShare('linkedin')"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0a66c2] px-4 text-xs font-extrabold text-white transition hover:opacity-90"
            >
              <i class="fa-brands fa-linkedin text-base" aria-hidden="true"></i>
              LinkedIn
            </a>
            <a
              [href]="twitterUrl()"
              target="_blank"
              rel="noopener noreferrer"
              (click)="trackShare('x')"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-4 text-xs font-extrabold text-white transition hover:opacity-90"
            >
              <i class="fa-brands fa-x-twitter text-base" aria-hidden="true"></i>
              Post on X
            </a>
            <button
              type="button"
              (click)="nativeShare()"
              class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-xs font-extrabold text-ink transition hover:bg-forest-900 hover:text-white"
            >
              <i class="fa-solid fa-share-nodes" aria-hidden="true"></i>
              {{ lang.t('More Apps', 'अन्य ऐप्स') }}
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ShareKitComponent {
  readonly lang = inject(LanguageService);
  private readonly analytics = inject(AnalyticsService);

  readonly refTag = signal('');
  readonly copied = signal(false);

  readonly cleanRef = computed(() =>
    this.refTag()
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  );

  readonly shareUrl = computed(() => {
    const base = 'https://bookyourorder.devtoolshub.co.in/';
    const ref = this.cleanRef();
    return ref
      ? `${base}?ref=${encodeURIComponent(ref)}&utm_source=partner_share&utm_medium=referral`
      : `${base}?utm_source=social_share&utm_medium=organic`;
  });

  readonly whatsappUrl = computed(() => {
    const msg = `Manage your restaurant with QR table ordering, digital menus, split bills & live kitchen screens — free starter plan on Book Your Order: ${this.shareUrl()}`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  });

  readonly linkedinUrl = computed(() =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.shareUrl())}`
  );

  readonly twitterUrl = computed(() => {
    const msg = 'QR table ordering, digital menus, split bills & live kitchen boards in one place for restaurants, cafés and hotels.';
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}&url=${encodeURIComponent(this.shareUrl())}`;
  });

  trackShare(channel: string): void {
    this.analytics.track('share_click', { channel, ref: this.cleanRef() || 'direct' });
  }

  async copyLink(): Promise<void> {
    this.trackShare('copy');
    try {
      await navigator.clipboard.writeText(this.shareUrl());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch { /* ignore */ }
  }

  async nativeShare(): Promise<void> {
    this.trackShare('native');
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Book Your Order — QR Ordering & Restaurant Management',
          text: 'Digital menus, QR ordering, split bills & live kitchen tracking. Start free:',
          url: this.shareUrl(),
        });
        return;
      } catch { /* fallback */ }
    }
    await this.copyLink();
  }
}
