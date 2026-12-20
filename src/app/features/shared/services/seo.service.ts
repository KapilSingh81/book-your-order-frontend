import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoConfig {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  ogType?: string;
  image?: string;
  keywords?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://bookyourorder.devtoolshub.co.in';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/og-preview.png`;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(cfg: SeoConfig): void {
    const fullUrl = cfg.path ? `${SITE_ORIGIN}${cfg.path.startsWith('/') ? cfg.path : '/' + cfg.path}` : SITE_ORIGIN;
    const ogImage = cfg.image || DEFAULT_OG_IMAGE;
    const robots = cfg.noindex ? 'noindex, nofollow' : 'index, follow';

    this.title.setTitle(cfg.title);
    this.setNameTag('description', cfg.description);
    this.setNameTag('robots', robots);
    if (cfg.keywords) this.setNameTag('keywords', cfg.keywords);

    this.setPropTag('og:title', cfg.title);
    this.setPropTag('og:description', cfg.description);
    this.setPropTag('og:type', cfg.ogType || 'website');
    this.setPropTag('og:url', fullUrl);
    this.setPropTag('og:image', ogImage);
    this.setPropTag('og:site_name', 'Book Your Order');

    this.setNameTag('twitter:card', 'summary_large_image');
    this.setNameTag('twitter:title', cfg.title);
    this.setNameTag('twitter:description', cfg.description);
    this.setNameTag('twitter:image', ogImage);

    this.setCanonical(fullUrl);
    if (cfg.schema) this.setJsonLd(cfg.schema);
    else this.clearJsonLd();
  }

  /** <meta name="robots">: pages that never call update() get indexable again after leaving a noindex page */
  setIndexable(indexable: boolean): void {
    this.setNameTag('robots', indexable ? 'index, follow' : 'noindex, nofollow');
  }

  private setNameTag(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setPropTag(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(href: string): void {
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): void {
    this.clearJsonLd();
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'byo-json-ld';
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }

  private clearJsonLd(): void {
    this.doc.getElementById('byo-json-ld')?.remove();
  }
}
