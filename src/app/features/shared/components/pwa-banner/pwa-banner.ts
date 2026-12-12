import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PwaService } from '../../services/pwa.service';

/** Offline patti, "naya version" patti aur (sirf customer ke phone par) "app install karo" patti */
@Component({
  selector: 'app-pwa-banner',
  templateUrl: './pwa-banner.html',
})
export class PwaBanner {
  readonly pwa = inject(PwaService);
  private readonly router = inject(Router);
  private readonly url = signal(this.router.url);
  readonly onCustomer = computed(() => this.url().startsWith('/h/'));
  readonly showInstall = computed(() => this.onCustomer() && this.pwa.canInstall());
  readonly iosHelp = signal(false);

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe((e) => this.url.set((e as NavigationEnd).urlAfterRedirects));
  }

  async install(): Promise<void> {
    if (this.pwa.hasNativePrompt()) await this.pwa.install();
    else this.iosHelp.set(true);
  }
}
