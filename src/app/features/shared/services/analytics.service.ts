import { Injectable } from '@angular/core';

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referral_code?: string;
}

const ATTR_KEY = 'byo-utm-attribution';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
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
    if (typeof window === 'undefined') return;
    const attr = this.getAttribution();
    const payload = {
      ...params,
      ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
      ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
      ...(attr.referral_code ? { referral_code: attr.referral_code } : {}),
    };

    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Record<string, unknown>[];
      plausible?: (event: string, opts?: { props?: Record<string, unknown> }) => void;
    };

    try {
      if (typeof w.gtag === 'function') w.gtag('event', eventName, payload);
      if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: eventName, ...payload });
      if (typeof w.plausible === 'function') w.plausible(eventName, { props: payload });
    } catch { /* non-blocking analytics */ }
  }
}
