import { Component, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PwaBanner } from './features/shared/components/pwa-banner/pwa-banner';
import { PwaService } from './features/shared/services/pwa.service';
import { AnalyticsService } from './features/shared/services/analytics.service';
import { SeoService } from './features/shared/services/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PwaBanner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  // Install / update events app khulte hi pakadne ke liye service yahin bana do
  private readonly pwa = inject(PwaService);
  private readonly router = inject(Router);
  private readonly analytics = inject(AnalyticsService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.analytics.init();
    this.analytics.captureFromUrl();
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = e.urlAfterRedirects || e.url;
        this.analytics.captureFromUrl();
        if (url.startsWith('/staff') || url.startsWith('/super-admin') || url.startsWith('/h/')) {
          this.seo.update({
            title: url.startsWith('/h/') ? 'Table Menu | Book Your Order' : 'Portal | Book Your Order',
            description: 'Book Your Order application screen.',
            path: url.split('?')[0],
            noindex: true,
          });
        }
      });
  }
}
