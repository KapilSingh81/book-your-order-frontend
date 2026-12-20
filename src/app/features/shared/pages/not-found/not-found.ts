import { Component, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

/** 404 page for unknown URLs (instead of silently redirecting to the landing page). Not indexed by search engines. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main class="grid min-h-screen place-items-center bg-paper px-4 py-16 text-ink">
      <div class="w-full max-w-lg rounded-3xl border border-line bg-white p-8 text-center shadow-sm sm:p-10">
        <a routerLink="/" class="inline-flex items-center gap-2 font-display text-lg font-extrabold text-forest-900">
          <img src="images/logo.svg" alt="" width="32" height="32" class="h-8 w-8" />
          Book Your Order
        </a>
        <p class="mt-8 font-display text-6xl font-extrabold text-marigold-500">404</p>
        <h1 class="mt-3 font-display text-2xl font-extrabold text-forest-900">Page not found</h1>
        <p class="mt-2 text-sm text-muted">
          We couldn't find <span class="break-all font-semibold text-ink">{{ path }}</span>. The link may be old or mistyped.
        </p>
        <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a routerLink="/" class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-forest-900 px-4 text-sm font-bold text-white transition hover:bg-forest-800">
            <i class="fa-solid fa-house" aria-hidden="true"></i> Home
          </a>
          <a routerLink="/restaurants" class="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-forest-900 transition hover:bg-paper">
            <i class="fa-solid fa-utensils" aria-hidden="true"></i> Restaurants
          </a>
          <a routerLink="/staff/login" class="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-forest-900 transition hover:bg-paper">
            <i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Staff login
          </a>
        </div>
      </div>
    </main>
  `,
})
export class NotFoundPage {
  readonly path = '/' + inject(ActivatedRoute).snapshot.url.map((s) => s.path).join('/');

  constructor() {
    const seo = inject(SeoService);
    // leaving the 404 page: don't let noindex stick on pages that don't set their own SEO
    inject(DestroyRef).onDestroy(() => seo.setIndexable(true));
    seo.update({
      title: 'Page not found | Book Your Order',
      description: 'The page you are looking for does not exist.',
      path: this.path,
      noindex: true,
    });
  }
}
