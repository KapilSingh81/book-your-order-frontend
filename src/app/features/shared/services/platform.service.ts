import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpService } from './http.services.ts/http.services';
import { API_CONSTANT } from '../CONSTANT/API_CONSTANT';
import { ILLUSTRATIONS, TINTS } from '../../customer/data/menu.data';
import { LanguageService } from './language.service';

export interface PlatformCurrency {
  code: string;
  symbol: string;
  label: string;
}

export interface PortionPreset {
  name: string;
  rows: [string, string][];
}

export interface GuideItem {
  title_en: string;
  title_hi: string;
  text_en: string;
  text_hi: string;
}

export interface GuideSection {
  audience: 'customer' | 'staff' | string;
  icon: string;
  title_en: string;
  title_hi: string;
  items: GuideItem[];
}

export interface PlatformConfig {
  platform_name: string;
  platform_tagline: string;
  platform_currency_code: string;
  platform_currency_symbol: string;
  default_hotel_rating: number;
  currencies: PlatformCurrency[];
  tints: string[];
  illustrations: string[];
  portion_presets: PortionPreset[];
  guide_sections: GuideSection[];
  i18n_overrides: Record<string, string>;
}

const FALLBACK_CURRENCIES: PlatformCurrency[] = [
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'AED', symbol: 'AED', label: 'AED' },
];

const FALLBACK_PRESETS: PortionPreset[] = [
  { name: 'Half + Full', rows: [['Half', ''], ['Full', '']] },
  { name: 'Regular', rows: [['Regular', '']] },
  { name: 'Small, Medium, Large', rows: [['Small', ''], ['Medium', ''], ['Large', '']] },
  { name: '1 pc + 6 pcs', rows: [['1 pc', ''], ['6 pcs', '']] },
];

const FALLBACK_GUIDE: GuideSection[] = [
  {
    audience: 'customer',
    icon: 'fa-utensils',
    title_en: 'For Dining Customers',
    title_hi: 'ग्राहकों के लिए (Dining Guide)',
    items: [
      { title_en: 'Scan Table QR:', title_hi: 'टेबल QR स्कैन करें:', text_en: 'Open your camera, scan the table QR code and browse the live menu.', text_hi: 'अपने फोन से टेबल पर लगा QR स्कैन करें और लाइव मेनू देखें।' },
      { title_en: 'Order & Add More Anytime:', title_hi: 'ऑर्डर करें और बाद में और जोड़ें:', text_en: 'Order starters or meals first, then add more items later — everything merges onto your single running bill.', text_hi: 'पहले जो चाहिए ऑर्डर करें, बाद में और आइटम जोड़ें — सब एक ही बिल में जुड़ता जाएगा।' },
      { title_en: 'Edit or Cancel Before Cooking:', title_hi: 'खाना बनने से पहले बदलें/रद्द करें:', text_en: 'On My Orders, change quantity, note, or cancel while the order is in the initial editable stage.', text_hi: 'My Orders पर जाकर खाना बनने से पहले आप मात्रा बदल सकते हैं या ऑर्डर रद्द कर सकते हैं।' },
      { title_en: 'Split Bill & PDF Invoice:', title_hi: 'बिल बांटें और PDF डाउनलोड करें:', text_en: 'Choose My bill or Whole table, settle via UPI/Cash, and download your PDF invoice.', text_hi: 'अपना अलग बिल या पूरे टेबल का बिल चुनें, UPI/Cash से भुगतान करें और PDF बिल डाउनलोड करें।' },
    ],
  },
  {
    audience: 'staff',
    icon: 'fa-store',
    title_en: 'For Hotel Owners & Staff',
    title_hi: 'होटल मालिक और स्टाफ के लिए',
    items: [
      { title_en: 'Dynamic Workflow & Theme:', title_hi: 'सब कुछ डायनामिक कस्टमाइज़ करें:', text_en: 'In Hotel Studio, customize order stages, brand colors, portal texts, payment methods, GST/service charge, and customer permissions.', text_hi: 'Hotel Studio में जाकर आप ऑर्डर स्टेजेस, थीम कलर, पोर्टल टेक्स्ट, पेमेंट मेथड और ग्राहक की अनुमतियां खुद बदल सकते हैं।' },
      { title_en: 'Counter & Kitchen Live Board:', title_hi: 'काउंटर और किचन लाइव स्क्रीन:', text_en: 'Orders arrive with sound, push & real-time alerts. Move orders across custom stages and manage split bills.', text_hi: 'नए ऑर्डर आवाज़ और लाइव नोटिफिकेशन के साथ आते हैं। उन्हें अपनी स्टेजेस में आगे बढ़ाएं और बिल सेटल करें।' },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private readonly api = inject(HttpService);
  private readonly lang = inject(LanguageService);

  private readonly _cfg = signal<PlatformConfig>({
    platform_name: 'Book Your Order',
    platform_tagline: 'Scan. Order. Split Bills. Track Live.',
    platform_currency_code: 'INR',
    platform_currency_symbol: '₹',
    default_hotel_rating: 4.5,
    currencies: FALLBACK_CURRENCIES,
    tints: TINTS,
    illustrations: ILLUSTRATIONS,
    portion_presets: FALLBACK_PRESETS,
    guide_sections: FALLBACK_GUIDE,
    i18n_overrides: {},
  });

  readonly config = this._cfg.asReadonly();
  readonly brandName = computed(() => this._cfg().platform_name || 'Book Your Order');
  readonly tagline = computed(() => this._cfg().platform_tagline);
  readonly currencyCode = computed(() => this._cfg().platform_currency_code || 'INR');
  readonly currencySymbol = computed(() => this._cfg().platform_currency_symbol || '₹');
  readonly currencies = computed(() => this._cfg().currencies);
  readonly tints = computed(() => this._cfg().tints);
  readonly illustrations = computed(() => this._cfg().illustrations);
  readonly portionPresets = computed(() => this._cfg().portion_presets);
  readonly guideSections = computed(() => this._cfg().guide_sections);

  constructor() {
    void this.load();
  }

  apply(cfg: Partial<PlatformConfig>): void {
    this._cfg.update((cur) => ({ ...cur, ...cfg }));
    this.lang.setOverrides(this._cfg().i18n_overrides);
  }

  async load(): Promise<void> {
    try {
      const cfg = await this.api.get<PlatformConfig>(API_CONSTANT.publicConfig);
      if (cfg) this.apply(cfg);
    } catch { /* fallback defaults remain active */ }
  }
}
