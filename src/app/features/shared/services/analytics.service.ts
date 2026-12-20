import { Injectable } from '@angular/core';
import { enviornment } from '../../../../enviornment/enviornment';

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referral_code?: string;
}

const ATTR_KEY = 'byo-utm-attribution';

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly gaId = (enviornment as { gaId?: string }).gaId?.trim() ?? '';
  private loaded = false;

  /**
   * Loads gtag.js only when a GA id is configured (environment.gaId). Called once at app start.
   * Note: the CSP in public/_headers already allows www.googletagmanager.com / www.google-analytics.com.
   */
  init(): void {
    if (this.loaded || !this.gaId || typeof document === 'undefined') return;
    this.loaded = true;
    const w = window as GtagWindow;
    w.dataLayer = w.dataLayer || [];
    // gtag must push the `arguments` object (not an array) for GA to read it
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      (w.dataLayer as unknown[]).push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', this.gaId, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.gaId)}`;
    document.head.appendChild(s);
  }

  captureFromUrl(): void {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const next: AttributionData = { ...this.getAttribution() };
      const utmSource = params.get('utm_source')?.trim();
      const utmMedium = params.get('utm_medium')?.trim();
      const utmCampaign = params.get('utm_campaign')?.trim();
      const utmContent = params.get('utm_content')?.trim();
      const ref = (params.get('ref') || params.get('referral'))?.trim();

      if (utmSource) next.utm_source = utmSource.slice(0, 80);
      if (utmMedium) next.utm_medium = utmMedium.slice(0, 80);
      if (utmCampaign) next.utm_campaign = utmCampaign.slice(0, 80);
      if (utmContent) next.utm_content = utmContent.slice(0, 80);
      if (ref) next.referral_code = ref.slice(0, 60);

      if (Object.keys(next).length) {
        sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
      }
    } catch { /* ignore storage restrictions */ }
  }

  getAttribution(): AttributionData {
    if (typeof window === 'undefined') return {};
    try {
      const raw = sessionStorage.getItem(ATTR_KEY);
      return raw ? (JSON.parse(raw) as AttributionData) : {};
    } catch {
      return {};
    }
  }

  /** Track non-PII product & marketing funnel events. */
  track(eventName: string, params: Record<string, string | number | boolean> = {}): void {
    // No GA configured -> silent no-op
    if (typeof window === 'undefined' || !this.gaId) return;
    const attr = this.getAttribution();
    const payload = {
      ...params,
      ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
      ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
      ...(attr.referral_code ? { referral_code: attr.referral_code } : {}),
    };

    const w = window as GtagWindow;
    try {
      if (typeof w.gtag === 'function') w.gtag('event', eventName, payload);
    } catch { /* non-blocking analytics */ }
  }
}
