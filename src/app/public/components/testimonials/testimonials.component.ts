import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LanguageService } from '../../../features/shared/services/language.service';
import {
  ReviewerRole,
  TESTIMONIALS_ARE_SAMPLES,
  TEXT_REVIEWS,
  VIDEO_TESTIMONIALS,
  VideoTestimonial,
} from './testimonials.data';

@Component({
  selector: 'app-testimonials',
  template: `
    <section class="overflow-hidden py-16 lg:py-24" aria-labelledby="testimonials-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-8">
        <!-- Heading + rating summary -->
        <div class="reveal grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div class="max-w-2xl">
            <span class="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">{{ lang.t('Owners & guests speak', 'मालिक और ग्राहक क्या कहते हैं') }}</span>
            <h2 id="testimonials-title" class="mt-3 font-display text-3xl font-extrabold text-ink sm:text-[2.6rem] sm:leading-[1.1]">
              {{ lang.t('Hear it from the people who use it every day.', 'रोज़ इस्तेमाल करने वालों से सुनिए।') }}
            </h2>
            @if (isSample) {
              <p class="mt-4 inline-flex items-center gap-2 rounded-full bg-marigold-300/40 px-3 py-1 text-[11px] font-extrabold text-forest-950">
                <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                {{ lang.t('Sample reviews for preview', 'प्रीव्यू के लिए सैंपल रिव्यू') }}
              </p>
            }
          </div>

          <div class="flex items-center gap-5 rounded-3xl border border-line bg-white p-5 shadow-lg shadow-forest-900/5">
            <div class="text-center">
              <p class="font-display text-5xl font-extrabold leading-none text-forest-950">{{ avgRating }}</p>
              <p class="mt-1 text-[11px] font-semibold text-muted">{{ lang.t('out of 5', '5 में से') }}</p>
            </div>
            <div class="min-w-0 border-l border-line pl-5">
              <div class="flex gap-0.5 text-marigold-500" [attr.aria-label]="avgRating + ' out of 5 stars'">
                @for (s of stars; track s) {
                  <i class="fa-solid" [class]="s <= roundedAvg ? 'fa-star' : (s - 0.5 <= +avgRating ? 'fa-star-half-stroke' : 'fa-star text-line')" aria-hidden="true"></i>
                }
              </div>
              <p class="mt-1.5 text-sm font-bold text-ink">{{ reviews.length + videos.length }} {{ lang.t('reviews', 'रिव्यू') }}</p>
              <p class="text-xs text-muted">{{ ownerCount }} {{ lang.t('owners & managers', 'मालिक व मैनेजर') }} &middot; {{ customerCount }} {{ lang.t('guests', 'ग्राहक') }}</p>
            </div>
          </div>
        </div>

        <!-- VIDEO SLIDER -->
        <div class="mt-12 flex items-center justify-between gap-4">
          <h3 class="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
            <span class="grid h-8 w-8 place-items-center rounded-xl bg-chili-500/10 text-chili-600"><i class="fa-solid fa-circle-play" aria-hidden="true"></i></span>
            {{ lang.t('Video stories', 'वीडियो रिव्यू') }}
          </h3>
          <div class="flex gap-2">
            <button type="button" (click)="scroll(videoTrack, -1)" class="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-forest-900 transition hover:bg-forest-900 hover:text-white" [attr.aria-label]="lang.t('Previous videos', 'पिछले वीडियो')">
              <i class="fa-solid fa-chevron-left text-xs" aria-hidden="true"></i>
            </button>
            <button type="button" (click)="scroll(videoTrack, 1)" class="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-forest-900 transition hover:bg-forest-900 hover:text-white" [attr.aria-label]="lang.t('Next videos', 'अगले वीडियो')">
              <i class="fa-solid fa-chevron-right text-xs" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div #videoTrack class="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-8 sm:px-8" role="list">
          @for (v of videos; track v.name) {
            <button
              type="button"
              role="listitem"
              (click)="openVideo(v)"
              class="group relative aspect-[4/5] w-[72%] shrink-0 snap-start overflow-hidden rounded-3xl bg-forest-950 text-left text-white shadow-xl shadow-forest-900/15 sm:w-[44%] lg:w-[calc((100%-3rem)/4)]"
              [attr.aria-label]="lang.t('Play video review by ', 'वीडियो रिव्यू चलाएं: ') + v.name + ', ' + v.hotel"
            >
              <img [src]="v.poster" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
              <div class="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" aria-hidden="true"></div>

              <span class="absolute left-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide" [class]="roleClass(v.role)">{{ roleLabel(v.role) }}</span>
              <span class="absolute right-4 top-4 rounded-full bg-black/50 px-2 py-0.5 text-[11px] font-bold backdrop-blur">{{ v.duration }}</span>

              <span class="absolute left-1/2 top-[42%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-marigold-400 text-xl text-forest-950 shadow-[0_10px_30px_-6px_rgba(255,191,60,.7)] transition duration-300 group-hover:scale-110" aria-hidden="true">
                <i class="fa-solid fa-play translate-x-0.5"></i>
              </span>

              <div class="absolute inset-x-0 bottom-0 p-4">
                <p class="line-clamp-3 text-sm leading-snug text-white/90">&ldquo;{{ v.quote }}&rdquo;</p>
                <div class="mt-3 flex items-center gap-2.5 border-t border-white/15 pt-3">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 font-display text-xs font-extrabold">{{ initials(v.name) }}</span>
                  <span class="min-w-0">
                    <span class="block truncate text-sm font-bold">{{ v.name }}</span>
                    <span class="block truncate text-[11px] text-white/65">{{ v.hotel }} &middot; {{ v.city }}</span>
                  </span>
                </div>
              </div>
            </button>
          }
        </div>

        <!-- TEXT REVIEW SLIDER -->
        <div class="mt-10 flex items-center justify-between gap-4">
          <h3 class="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
            <span class="grid h-8 w-8 place-items-center rounded-xl bg-marigold-300/50 text-forest-950"><i class="fa-solid fa-star" aria-hidden="true"></i></span>
            {{ lang.t('Ratings & reviews', 'रेटिंग और रिव्यू') }}
          </h3>
          <div class="flex gap-2">
            <button type="button" (click)="scroll(reviewTrack, -1)" class="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-forest-900 transition hover:bg-forest-900 hover:text-white" [attr.aria-label]="lang.t('Previous reviews', 'पिछले रिव्यू')">
              <i class="fa-solid fa-chevron-left text-xs" aria-hidden="true"></i>
            </button>
            <button type="button" (click)="scroll(reviewTrack, 1)" class="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-forest-900 transition hover:bg-forest-900 hover:text-white" [attr.aria-label]="lang.t('Next reviews', 'अगले रिव्यू')">
              <i class="fa-solid fa-chevron-right text-xs" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div
          #reviewTrack
          class="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-8 sm:px-8"
          role="list"
          (mouseenter)="paused.set(true)"
          (mouseleave)="paused.set(false)"
          (focusin)="paused.set(true)"
          (focusout)="paused.set(false)"
          (touchstart)="paused.set(true)"
        >
          @for (r of reviews; track r.name) {
            <article role="listitem" class="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-line bg-white p-6 transition hover:border-forest-900/20 hover:shadow-xl hover:shadow-forest-900/10 sm:w-[46%] lg:w-[calc((100%-2rem)/3)]">
              <div class="flex items-center justify-between gap-3">
                <div class="flex gap-0.5 text-sm" [attr.aria-label]="r.rating + ' out of 5 stars'">
                  @for (s of stars; track s) {
                    <i class="fa-solid fa-star" [class]="s <= r.rating ? 'text-marigold-500' : 'text-line'" aria-hidden="true"></i>
                  }
                </div>
                <i class="fa-solid fa-quote-right text-2xl text-forest-900/10" aria-hidden="true"></i>
              </div>
              <p class="mt-4 font-display text-base font-extrabold text-ink">{{ r.highlight }}</p>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">&ldquo;{{ r.text }}&rdquo;</p>
              <div class="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-forest-800 to-forest-950 font-display text-xs font-extrabold text-marigold-400">{{ initials(r.name) }}</span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-bold text-ink">{{ r.name }}</p>
                  <p class="truncate text-xs text-muted">{{ r.hotel }} &middot; {{ r.city }}</p>
                </div>
                <span class="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide" [class]="roleClass(r.role)">{{ roleLabel(r.role) }}</span>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- VIDEO MODAL -->
    @if (active(); as v) {
      <div class="fixed inset-0 z-[100] grid place-items-center bg-forest-950/85 p-4 backdrop-blur-sm" (click)="close()" role="dialog" aria-modal="true" [attr.aria-label]="v.name + ' video review'">
        <div class="pop-in relative w-full max-w-3xl overflow-hidden rounded-3xl bg-forest-950 text-white shadow-2xl ring-1 ring-white/10" (click)="$event.stopPropagation()">
          <button type="button" (click)="close()" class="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70" [attr.aria-label]="lang.t('Close', 'बंद करें')">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>

          @if (v.videoUrl) {
            <video [src]="v.videoUrl" [poster]="v.poster" controls autoplay playsinline class="aspect-video w-full bg-black"></video>
          } @else if (embedUrl(); as url) {
            <iframe [src]="url" class="aspect-video w-full" title="Video review" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
          } @else {
            <div class="relative aspect-video w-full">
              <img [src]="v.poster" alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" />
              <div class="absolute inset-0 grid place-items-center bg-gradient-to-t from-forest-950 to-forest-950/40 p-6 text-center sm:p-12">
                <div>
                  <i class="fa-solid fa-quote-left text-3xl text-marigold-400" aria-hidden="true"></i>
                  <p class="mt-4 font-display text-lg font-bold leading-snug sm:text-2xl">{{ v.quote }}</p>
                  <p class="mt-4 text-xs font-semibold text-white/60">{{ lang.t('Video coming soon', 'वीडियो जल्द आ रहा है') }}</p>
                </div>
              </div>
            </div>
          }

          <div class="flex items-center gap-3 p-4 sm:p-5">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-marigold-400 font-display text-sm font-extrabold text-forest-950">{{ initials(v.name) }}</span>
            <div class="min-w-0 flex-1">
              <p class="truncate font-display font-extrabold">{{ v.name }}</p>
              <p class="truncate text-xs text-white/65">{{ roleLabel(v.role) }} &middot; {{ v.hotel }}, {{ v.city }}</p>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class TestimonialsComponent {
  readonly lang = inject(LanguageService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  readonly isSample = TESTIMONIALS_ARE_SAMPLES;
  readonly videos = VIDEO_TESTIMONIALS;
  readonly reviews = TEXT_REVIEWS;
  readonly stars = [1, 2, 3, 4, 5];

  readonly avgRating = (TEXT_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / (TEXT_REVIEWS.length || 1)).toFixed(1);
  readonly roundedAvg = Math.floor(+this.avgRating);
  readonly ownerCount = [...TEXT_REVIEWS, ...VIDEO_TESTIMONIALS].filter((r) => r.role !== 'customer').length;
  readonly customerCount = [...TEXT_REVIEWS, ...VIDEO_TESTIMONIALS].filter((r) => r.role === 'customer').length;

  readonly videoTrack = viewChild.required<ElementRef<HTMLElement>>('videoTrack');
  readonly reviewTrack = viewChild.required<ElementRef<HTMLElement>>('reviewTrack');

  readonly active = signal<VideoTestimonial | null>(null);
  readonly embedUrl = signal<SafeResourceUrl | null>(null);
  readonly paused = signal(false);

  constructor() {
    // Review slider khud aage badhta hai (hover/focus par ruk jaata hai, reduced-motion me band)
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const id = window.setInterval(() => {
        if (!this.paused() && !this.active() && document.visibilityState === 'visible') {
          this.scroll(this.reviewTrack(), 1, true);
        }
      }, 5000);
      this.destroyRef.onDestroy(() => window.clearInterval(id));
    });
  }

  scroll(track: ElementRef<HTMLElement> | HTMLElement, dir: 1 | -1, loop = false): void {
    const el = track instanceof ElementRef ? track.nativeElement : track;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (loop && dir === 1 && atEnd) {
      el.scrollTo({ left: 0 });
      return;
    }
    el.scrollBy({ left: step * dir });
  }

  openVideo(v: VideoTestimonial): void {
    this.embedUrl.set(
      !v.videoUrl && v.youtubeId
        ? this.sanitizer.bypassSecurityTrustResourceUrl(
            `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0`,
          )
        : null,
    );
    this.active.set(v);
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.active.set(null);
    this.embedUrl.set(null);
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  roleLabel(role: ReviewerRole): string {
    return role === 'owner'
      ? this.lang.t('Owner', 'मालिक')
      : role === 'manager'
        ? this.lang.t('Manager', 'मैनेजर')
        : this.lang.t('Guest', 'ग्राहक');
  }

  roleClass(role: ReviewerRole): string {
    return role === 'customer' ? 'bg-leaf/15 text-leaf' : 'bg-marigold-400 text-forest-950';
  }
}
