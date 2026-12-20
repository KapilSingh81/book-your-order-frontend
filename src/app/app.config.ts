import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideServiceWorker } from '@angular/service-worker';
import { provideRouter, withInMemoryScrolling, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

import { routes } from './app.routes';
import { HttpInterceptorService } from './features/shared/services/interceptors/http.interceptor';
import { AreaPreloadingStrategy } from './features/shared/services/area-preloading.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Jis area me user hai (guest /h/, staff /staff) uske screens pehle se download, taaki internet jaane par bhi
      // screen badle. Marketing site visitors ko staff/admin code download nahi karna padta.
      withPreloading(AreaPreloadingStrategy),
    ),
    // Kept for when the backend is connected. The customer screens below use static data only.
    provideHttpClient(withInterceptors([HttpInterceptorService])),
    provideAnimations(),
    // PWA: app shell offline cache + push. Dev server (ng serve) me band, `ng build` (production) me chalu
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideToastr({
      positionClass: 'toast-top-center',
      timeOut: 2600,
      closeButton: false,
      progressBar: false,
      preventDuplicates: true,
      newestOnTop: true,
    }),
  ],
};
