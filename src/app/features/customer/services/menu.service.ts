import { Injectable, computed, inject, signal } from '@angular/core';
import {
  Category, DEFAULT_CONTENT, DEFAULT_STAGES, DEFAULT_THEME, Dish, Hotel, HotelData,
  HotelSettings, ILLUSTRATIONS, OrderStage, PLATE_IMAGE, PayMethod, TINTS, TableConfig, lowestPrice,
} from '../data/menu.data';
import { loadJson, saveJson } from './local-store';
import { HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../shared/CONSTANT/API_CONSTANT';
import { StaffSession } from '../../staff/services/staff-session';
import { ThemeService } from '../../shared/services/theme.service';
import { LanguageService } from '../../shared/services/language.service';
import { PlatformService } from '../../shared/services/platform.service';

const SLUG_KEY = 'byo-slug';

/** "Panner Tikka" -> ['paner', 'tika']: lowercase words with doubled letters squeezed, so common spellings meet */
const wordsOf = (name: string): string[] =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).map((w) => w.replace(/(.)\1+/g, '$1'));

const closeWords = (a: string, b: string): boolean => {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
  // one letter added, dropped or changed (biriyani / biryani, tika / tikka)
  let i = 0, j = 0, diff = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++diff > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return diff + (a.length - i) + (b.length - j) <= 1;
};

const LIBRARY = ILLUSTRATIONS.map((key) => ({ key, words: wordsOf(key) }));

/** Built-in photo whose every word appears in the dish name ("Paneer Tikka Masala" -> paneer-tikka), or '' */
export const libraryPhotoFor = (name: string): string => {
  const words = wordsOf(name);
  let best = '';
  let bestLen = 0;
  for (const p of LIBRARY) {
    if (p.words.length > bestLen && p.words.every((w) => words.some((x) => closeWords(w, x)))) {
      best = p.key;
      bestLen = p.words.length;
    }
  }
  return best;
};

const emptyHotel = (): Hotel => ({
  slug: '', name: '', ownerName: '', city: '', tagline: '', address: '', phone: '',
  whatsappNumber: '', whatsappNotifyEnabled: false, gstin: '', taxRate: 0.05,
  taxLabel: 'GST', splitTax: true, serviceChargeRate: 0, currencyCode: 'INR', currencySymbol: '₹',
  defaultLang: 'en', website: '', logo: '', coverImage: '',
  geoMode: 'off', lat: null, lng: null, geoRadius: 150,
  requireQrToken: true, allowCustomerPay: false, allowCustomerEdit: true,
  allowCustomerCancel: true, allowCustomerTableSwitch: true, googleRating: 4.5,
  theme: { ...DEFAULT_THEME }, content: { ...DEFAULT_CONTENT },
});

interface ServerHotel {
  hotel_name: string; hotel_slug: string; owner_name?: string; city?: string; tagline: string | null;
  hotel_address: string; phone_number: string; whatsapp_number?: string; whatsapp_notify_enabled?: boolean;
  GSTIN: string | null; website: string | null; logo: string | null; cover_image?: string | null;
  tax_rate: number; tax_label?: string; split_tax?: boolean; service_charge_rate?: number;
  currency_code?: string; currency_symbol?: string; default_lang?: 'en' | 'hi';
  geo_mode?: 'off' | 'warn' | 'block'; latitude?: number | null; longitude?: number | null; geo_radius_m?: number;
  require_qr_token?: boolean; allow_customer_pay?: boolean; allow_customer_edit?: boolean;
  allow_customer_cancel?: boolean; allow_customer_table_switch?: boolean; google_rating?: number;
  theme?: Hotel['theme']; content?: Hotel['content'];
}

interface ServerMenu {
  hotel: ServerHotel;
  stages?: OrderStage[];
  categories: { id: string; name: string; blurb: string }[];
  dishes: Dish[];
  tables: { number: number; name: string; seats: number }[];
  payment_methods: PayMethod[];
  settings: Partial<HotelSettings>;
}

interface ServerTable { pk_table_id: number; table_number: number; table_label: string; seats: number; qr_token: string }

const mapHotel = (h: ServerHotel): Hotel => ({
  slug: h.hotel_slug, name: h.hotel_name, ownerName: h.owner_name ?? '', city: h.city ?? '',
  tagline: h.tagline ?? '', address: h.hotel_address, phone: h.phone_number,
  whatsappNumber: h.whatsapp_number ?? '', whatsappNotifyEnabled: !!h.whatsapp_notify_enabled,
  gstin: h.GSTIN ?? '', taxRate: Number(h.tax_rate ?? 0.05),
  taxLabel: h.tax_label || 'GST', splitTax: h.split_tax !== false,
  serviceChargeRate: Number(h.service_charge_rate ?? 0),
  currencyCode: h.currency_code || 'INR', currencySymbol: h.currency_symbol || '₹',
  defaultLang: h.default_lang === 'hi' ? 'hi' : 'en',
  website: h.website ?? '', logo: h.logo ?? '', coverImage: h.cover_image ?? '',
  geoMode: h.geo_mode ?? 'off', lat: h.latitude ?? null, lng: h.longitude ?? null, geoRadius: h.geo_radius_m ?? 150,
  requireQrToken: h.require_qr_token !== false,
  allowCustomerPay: !!h.allow_customer_pay,
  allowCustomerEdit: h.allow_customer_edit !== false,
  allowCustomerCancel: h.allow_customer_cancel !== false,
  allowCustomerTableSwitch: h.allow_customer_table_switch !== false,
  googleRating: Number(h.google_rating ?? 0) || 0,
  theme: { ...DEFAULT_THEME, ...(h.theme || {}) },
  content: {
    ...DEFAULT_CONTENT,
    ...(h.content || {}),
    howSteps: (h.content?.howSteps?.length ? h.content.howSteps : DEFAULT_CONTENT.howSteps),
  },
});

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly api = inject(HttpService);
  private readonly session = inject(StaffSession);
  private readonly themeSvc = inject(ThemeService);
  private readonly langSvc = inject(LanguageService);
  private readonly platform = inject(PlatformService);

  private readonly _data = signal<HotelData>({ hotel: emptyHotel(), categories: [], dishes: [], tables: [] });

  readonly slug = signal<string>(loadJson<string>(SLUG_KEY, ''));
  readonly loading = signal(false);
  readonly loaded = signal(false);
  readonly error = signal('');
  readonly methods = signal<PayMethod[]>([]);
  readonly stages = signal<OrderStage[]>(DEFAULT_STAGES);
  readonly allStages = signal<OrderStage[]>(DEFAULT_STAGES);
  readonly settings = signal<HotelSettings>({
    customerPay: false, requireQr: true, customerEdit: true, customerCancel: true, customerTableSwitch: true, defaultLang: 'en',
  });
  readonly customerPay = computed(() => this.settings().customerPay);

  readonly hotel = computed(() => this._data().hotel);
  readonly theme = computed(() => this._data().hotel.theme);
  readonly content = computed(() => this._data().hotel.content);
  readonly currencySymbol = computed(() => this._data().hotel.currencySymbol || '₹');
  readonly currencyCode = computed(() => this._data().hotel.currencyCode || 'INR');
  readonly categories = computed(() => this._data().categories);
  readonly dishes = computed(() => this._data().dishes);
  readonly tables = computed(() => [...this._data().tables].sort((a, b) => a.number - b.number));
  readonly base = computed(() => (this.slug() ? `/h/${this.slug()}` : '/'));
  readonly dishMap = computed(() => Object.fromEntries(this._data().dishes.map((d) => [d.id, d])) as Record<string, Dish>);

  async load(slug: string, silent = false): Promise<boolean> {
    if (!slug) return false;
    if (!silent) { this.loading.set(true); this.error.set(''); }
    try {
      const m = await this.api.get<ServerMenu>(apiUrl(API_CONSTANT.publicMenu, { slug }));
      const tints = this.platform.tints().length ? this.platform.tints() : TINTS;
      const categories: Category[] = m.categories.map((c, i) => ({ id: c.id, name: c.name, blurb: c.blurb, cover: '', tint: tints[i % tints.length] }));
      let tables: TableConfig[] = m.tables.map((t) => ({ id: 0, number: t.number, name: t.name, seats: t.seats, token: '' }));

      const staff = this.session.user();
      if (staff && staff.hotelSlug === slug) {
        try { tables = await this.fetchStaffTables(); } catch { /* guest view of tables is fine */ }
        try {
          const allS = await this.api.get<OrderStage[]>(API_CONSTANT.hotelStages);
          if (allS.length) this.allStages.set(allS);
        } catch { /* ignore */ }
      }

      const hotel = mapHotel(m.hotel);
      this._data.set({ hotel, categories, dishes: m.dishes, tables });
      this.methods.set(m.payment_methods);
      const stages = m.stages?.length ? m.stages : DEFAULT_STAGES;
      this.stages.set(stages);
      if (!staff) this.allStages.set(stages);

      this.settings.set({
        customerPay: !!m.settings?.customerPay,
        requireQr: m.settings?.requireQr !== false,
        customerEdit: m.settings?.customerEdit !== false,
        customerCancel: m.settings?.customerCancel !== false,
        customerTableSwitch: m.settings?.customerTableSwitch !== false,
        defaultLang: m.settings?.defaultLang === 'hi' ? 'hi' : 'en',
      });
      this.themeSvc.apply(hotel.theme);
      this.langSvc.applyHotelDefault(hotel.defaultLang);

      this.slug.set(m.hotel.hotel_slug);
      saveJson(SLUG_KEY, m.hotel.hotel_slug);
      this.loaded.set(true);
      this.error.set('');
      return true;
    } catch (e) {
      if (!silent) this.error.set((e as Error).message);
      return false;
    } finally {
      this.loading.set(false);
    }
  }

  refresh(silent = true): Promise<boolean> { return this.load(this.slug(), silent); }

  private async fetchStaffTables(): Promise<TableConfig[]> {
    const rows = await this.api.get<ServerTable[]>(API_CONSTANT.tableList);
    return rows.map((t) => ({ id: t.pk_table_id, number: t.table_number, name: t.table_label ?? '', seats: t.seats, token: t.qr_token }));
  }

  dish(id: string): Dish | undefined { return this.dishMap()[id]; }
  category(id: string): Category | undefined { return this.categories().find((c) => c.id === id); }
  table(n: number): TableConfig | undefined { return this._data().tables.find((t) => t.number === n); }
  seatsOf(n: number): number { return this.table(n)?.seats ?? 0; }
  priceFrom(d: Dish): number { return lowestPrice(d); }

  imageOf(d: Dish | undefined | null): string {
    return this.photoOf(d) || PLATE_IMAGE;
  }

  /** Real picture of a dish: its uploaded photo, its chosen illustration, or a built-in photo matching its name. '' if none */
  photoOf(d: Dish | undefined | null): string {
    if (!d) return '';
    if (!d.image) {
      const match = libraryPhotoFor(d.name);
      return match ? `images/dishes/${match}.webp` : '';
    }
    if (d.image.startsWith('data:') || d.image.startsWith('blob:')) return d.image;
    if (d.image.startsWith('/')) return this.api.fileUrl(d.image);
    return `images/dishes/${d.image}.webp`;
  }

  coverOf(c: Category): string {
    if (c.cover) return `images/dishes/${c.cover}.webp`;
    return this.imageOf(this.dishes().find((d) => d.category === c.id));
  }

  logoOf(): string { return this.api.fileUrl(this.hotel().logo) || 'images/logo.svg'; }
  coverImageOf(): string { return this.hotel().coverImage ? this.api.fileUrl(this.hotel().coverImage) : ''; }

  siteAddress(): string {
    const w = this._data().hotel.website.trim().replace(/\/+$/, '');
    return w || window.location.origin;
  }
  qrUrl(t: TableConfig): string {
    return `${this.siteAddress()}/h/${this._data().hotel.slug}?t=${t.number}&k=${t.token}`;
  }
  usingLocalAddress(): boolean {
    return /localhost|127\.0\.0\.1|192\.168\.|10\.\d+\.|\.local\b/.test(this.siteAddress());
  }

  // ---------- writing (owner) ----------
  async updateHotel(patch: Partial<Hotel>, logo?: File | null, coverImage?: File | null): Promise<void> {
    const fd = new FormData();
    const map: Record<string, string> = {
      name: 'hotel_name', ownerName: 'owner_name', city: 'city', tagline: 'tagline',
      address: 'hotel_address', phone: 'phone_number', whatsappNumber: 'whatsapp_number',
      gstin: 'GSTIN', website: 'website', taxLabel: 'tax_label',
      currencyCode: 'currency_code', currencySymbol: 'currency_symbol', defaultLang: 'default_lang',
    };
    const boolMap: Record<string, string> = {
      whatsappNotifyEnabled: 'whatsapp_notify_enabled',
      splitTax: 'split_tax',
      requireQrToken: 'require_qr_token',
      allowCustomerPay: 'allow_customer_pay',
      allowCustomerEdit: 'allow_customer_edit',
      allowCustomerCancel: 'allow_customer_cancel',
      allowCustomerTableSwitch: 'allow_customer_table_switch',
    };
    for (const [k, v] of Object.entries(patch)) {
      if (map[k]) fd.append(map[k], String(v ?? ''));
      if (boolMap[k]) fd.append(boolMap[k], String(!!v));
      if (k === 'taxRate') fd.append('tax_rate', String(v));
      if (k === 'serviceChargeRate') fd.append('service_charge_rate', String(v));
      if (k === 'geoMode') fd.append('geo_mode', String(v));
      if (k === 'geoRadius') fd.append('geo_radius_m', String(v));
      if (k === 'lat') fd.append('latitude', v === null ? '' : String(v));
      if (k === 'lng') fd.append('longitude', v === null ? '' : String(v));
      if (k === 'googleRating') fd.append('google_rating', String(v));
      if (k === 'theme') fd.append('theme_config', JSON.stringify(v));
      if (k === 'content') fd.append('portal_content', JSON.stringify(v));
    }
    if (logo) fd.append('logo', logo);
    if (coverImage) fd.append('cover_image', coverImage);
    await this.api.put(API_CONSTANT.hotelMe, fd);
    await this.refresh();
  }

  // ---------- stages CRUD ----------
  async createStage(payload: { label: string; hint?: string; icon?: string; color?: string; customer_editable?: boolean }): Promise<void> {
    const list = await this.api.post<OrderStage[]>(API_CONSTANT.hotelStages, payload);
    this.allStages.set(list);
    await this.refresh();
  }

  async updateStage(id: number, patch: Partial<OrderStage>): Promise<void> {
    const list = await this.api.put<OrderStage[]>(apiUrl(API_CONSTANT.hotelStageUpdate, { id }), patch);
    this.allStages.set(list);
    await this.refresh();
  }

  async reorderStages(ids: number[]): Promise<void> {
    const list = await this.api.put<OrderStage[]>(API_CONSTANT.hotelStageReorder, { ids });
    this.allStages.set(list);
    await this.refresh();
  }

  async deleteStage(id: number): Promise<void> {
    const list = await this.api.delete<OrderStage[]>(apiUrl(API_CONSTANT.hotelStageDelete, { id }));
    this.allStages.set(list);
    await this.refresh();
  }

  // ---------- payment methods CRUD ----------
  async fetchAllPayMethods(): Promise<PayMethod[]> {
    return this.api.get<PayMethod[]>(API_CONSTANT.paymentMethodList);
  }
  async createPayMethod(payload: { method_name: string; hint?: string; icon?: string }): Promise<void> {
    await this.api.post(API_CONSTANT.paymentMethodCreate, payload);
    await this.refresh();
  }
  async updatePayMethod(id: number, patch: { method_name?: string; hint?: string; icon?: string; status?: boolean }): Promise<void> {
    await this.api.put(apiUrl(API_CONSTANT.paymentMethodUpdate, { id }), patch);
    await this.refresh();
  }
  async deletePayMethod(id: number): Promise<void> {
    await this.api.delete(apiUrl(API_CONSTANT.paymentMethodDelete, { id }));
    await this.refresh();
  }

  // ---------- dishes / categories / tables ----------
  async saveDish(dish: Dish, photo?: File | null): Promise<void> {
    const fd = new FormData();
    fd.append('fk_category_id', dish.category);
    fd.append('dish_name', dish.name);
    fd.append('description', dish.desc);
    fd.append('is_veg', String(dish.veg));
    fd.append('spicy_level', String(dish.spicy));
    fd.append('prep_minutes', String(dish.minutes));
    fd.append('is_bestseller', String(!!dish.bestseller));
    fd.append('is_available', String(dish.available));
    fd.append('portions', JSON.stringify(dish.portions.map((p) => ({
      pk_portion_id: /^\d+$/.test(p.id) ? Number(p.id) : undefined, portion_label: p.label, price: p.price,
    }))));
    if (photo) fd.append('image', photo);
    else if (!dish.image) fd.append('remove_image', 'true');
    else if (dish.image && !dish.image.startsWith('/') && !dish.image.startsWith('data:') && !dish.image.startsWith('blob:')) fd.append('illustration', dish.image);

    if (/^\d+$/.test(dish.id)) await this.api.put(apiUrl(API_CONSTANT.dishUpdate, { id: dish.id }), fd);
    else await this.api.post(API_CONSTANT.dishCreate, fd);
    await this.refresh();
  }

  async deleteDish(id: string): Promise<void> {
    await this.api.delete(apiUrl(API_CONSTANT.dishDelete, { id }));
    await this.refresh();
  }

  async setAvailable(id: string, available: boolean): Promise<void> {
    this._data.update((d) => ({ ...d, dishes: d.dishes.map((x) => (x.id === id ? { ...x, available } : x)) }));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.dishAvailability, { id }), { is_available: available });
    } catch (e) {
      await this.refresh();
      throw e;
    }
  }

  async addCategory(name: string): Promise<Category> {
    const row = await this.api.post<{ pk_category_id: number }>(API_CONSTANT.categoryCreate, { category_name: name.trim() });
    await this.refresh();
    return this.category(String(row.pk_category_id)) ?? { id: String(row.pk_category_id), name: name.trim(), blurb: '', cover: '', tint: TINTS[0] };
  }

  async renameCategory(id: string, name: string): Promise<void> {
    const c = this.category(id);
    await this.api.put(apiUrl(API_CONSTANT.categoryUpdate, { id }), { category_name: name.trim() || c?.name, blurb: c?.blurb ?? '' });
    await this.refresh();
  }

  async deleteCategory(id: string): Promise<void> {
    await this.api.delete(apiUrl(API_CONSTANT.categoryDelete, { id }));
    await this.refresh();
  }

  async addTables(from: number, to: number, seats: number): Promise<number> {
    const rows = await this.api.post<unknown[]>(API_CONSTANT.tableCreate, { from, to, seats });
    await this.refresh();
    return rows.length;
  }

  async updateTable(n: number, patch: Partial<Pick<TableConfig, 'seats' | 'name'>>): Promise<void> {
    const t = this.table(n);
    if (!t) return;
    const body: Record<string, unknown> = {};
    if (patch.seats !== undefined) body['seats'] = patch.seats;
    if (patch.name !== undefined) body['table_label'] = patch.name;
    await this.api.put(apiUrl(API_CONSTANT.tableUpdate, { id: t.id }), body);
    await this.refresh();
  }

  async regenerateToken(n: number): Promise<void> {
    const t = this.table(n);
    if (!t) return;
    await this.api.post(apiUrl(API_CONSTANT.tableToken, { id: t.id }));
    await this.refresh();
  }

  async deleteTable(n: number): Promise<void> {
    const t = this.table(n);
    if (!t) return;
    await this.api.delete(apiUrl(API_CONSTANT.tableDelete, { id: t.id }));
    await this.refresh();
  }
}
