import { Injectable, inject } from '@angular/core';
import { PreloadingStrategy, Route, Router } from '@angular/router';
import { Observable, of } from 'rxjs';

/**
 * Preloads only routes that ask for it:
 *  - data: { preload: true }          -> always (after first page is stable)
 *  - data: { preloadIn: '/staff' }    -> only once the user is inside that area (URL prefix)
 * Visitors of the marketing site no longer download staff / super-admin / customer code they never use,
 * while staff and guests still get their screens cached for flaky internet.
 */
@Injectable({ providedIn: 'root' })
export class AreaPreloadingStrategy implements PreloadingStrategy {
  private readonly router = inject(Router);

  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const data = route.data ?? {};
    if (data['preload'] === true) return load();
    const area = data['preloadIn'];
    if (typeof area === 'string' && this.router.url.startsWith(area)) return load();
    return of(null);
  }
}
