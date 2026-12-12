import { Injectable, computed, inject, signal } from '@angular/core';
import { Category, Dish, Hotel, HotelData, PLATE_IMAGE, PayMethod, TINTS, TableConfig, lowestPrice } from '../data/menu.data';
import { loadJson, saveJson } from './local-store';
import { HttpService } from '../../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../../shared/CONSTANT/API_CONSTANT';
import { StaffSession } from '../../staff/services/staff-session';

const SLUG_KEY = 'byo-slug';

const emptyHotel = (): Hotel => ({ slug: '', name: '', tagline: '', address: '', phone: '', gstin: '', taxRate: 0.05, website: '', logo: '', geoMode: 'off', lat: null, lng: null, geoRadius: 150 });

/** Server ke raw rows (public menu API) */
interface ServerMenu {
  hotel: {
    hotel_name: string; hotel_slug: string; tagline: string | null; hotel_address: string; phone_number: string;
    GSTIN: string | null; website: string | null; logo: string | null; tax_rate: number;
    geo_mode?: 'off' | 'warn' | 'block'; latitude?: number | null; longitude?: number | null; geo_radius_m?: number;
  };
  categories: { id: string; name: string; blurb: string }[];
  dishes: Dish[];
  tables: { number: number; name: string; seats: number }[];
  payment_methods: PayMethod[];
  settings: { customerPay: boolean; requireQr: boolean };
}

interface ServerTable { pk_table_id: number; table_number: number; table_label: string; seats: number; qr_token: string }

const mapHotel = (h: ServerMenu['hotel']): Hotel => ({
  slug: h.hotel_slug, name: h.hotel_name, tagline: h.tagline ?? '', address: h.hotel_address, phone: h.phone_number,
  gstin: h.GSTIN ?? '', taxRate: Number(h.tax_rate), website: h.website ?? '', logo: h.logo ?? '',
  geoMode: h.geo_mode ?? 'off', lat: h.latitude ?? null, lng: h.longitude ?? null, geoRadius: h.geo_radius_m ?? 150,
});

/**
 * Hotel, menu aur tables. Customer ke liye public API (login nahi), staff login ho to tables ke QR secret bhi aate hain.
 * Likhne wale (owner) methods API call karke menu dobara load kar lete hain.
 */
@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly api = inject(HttpService);
  private readonly session = inject(StaffSession);

  private readonly _data = signal<HotelData>({ hotel: emptyHotel(), categories: [], dishes: [], tables: [] });

  readonly slug = signal<string>(loadJson<string>(SLUG_KEY, ''));
  readonly loading = signal(false);
  readonly loaded = signal(false);
  readonly error = signal('');
  readonly methods = signal<PayMethod[]>([]);
  /** Customer khud pay kar sakta hai ya counter par (server setting) */
  readonly customerPay = signal(false);

  readonly hotel = computed(() => this._data().hotel);
  readonly categories = computed(() => this._data().categories);
  readonly dishes = computed(() => this._data().dishes);
  readonly tables = computed(() => [...this._data().tables].sort((a, b) => a.number - b.number));
  readonly base = computed(() => (this.slug() ? `/h/${this.slug()}` : '/'));
  readonly dishMap = computed(() => Object.fromEntries(this._data().dishes.map((d) => [d.id, d])) as Record<string, Dish>);

  // ---------- loading ----------
  /** Slug ka menu server se laao. Staff login ho to tables ke secret bhi. */
  async load(slug: string, silent = false): Promise<boolean> {
    if (!slug) return false;
    if (!silent) { this.loading.set(true); this.error.set(''); }
    try {
      const m = await this.api.get<ServerMenu>(apiUrl(API_CONSTANT.publicMenu, { slug }));
      const categories: Category[] = m.categories.map((c, i) => ({ id: c.id, name: c.name, blurb: c.blurb, cover: '', tint: TINTS[i % TINTS.length] }));
      let tables: TableConfig[] = m.tables.map((t) => ({ id: 0, number: t.number, name: t.name, seats: t.seats, token: '' }));

      const staff = this.session.user();
      if (staff && staff.hotelSlug === slug) {
        try { tables = await this.fetchStaffTables(); } catch { /* guest view of tables is fine */ }
      }

      this._data.set({ hotel: mapHotel(m.hotel), categories, dishes: m.dishes, tables });
      this.methods.set(m.payment_methods);
      this.customerPay.set(m.settings.customerPay);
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

  // ---------- reading ----------
  dish(id: string): Dish | undefined { return this.dishMap()[id]; }
  category(id: string): Category | undefined { return this.categories().find((c) => c.id === id); }
  table(n: number): TableConfig | undefined { return this._data().tables.find((t) => t.number === n); }
  seatsOf(n: number): number { return this.table(n)?.seats ?? 0; }
  priceFrom(d: Dish): number { return lowestPrice(d); }

  imageOf(d: Dish | undefined | null): string {
    if (!d || !d.image) return PLATE_IMAGE;
    if (d.image.startsWith('data:') || d.image.startsWith('blob:')) return d.image;
    if (d.image.startsWith('/')) return this.api.fileUrl(d.image);
    return `images/dishes/${d.image}.svg`;
  }

  coverOf(c: Category): string {
    if (c.cover) return `images/dishes/${c.cover}.svg`;
    return this.imageOf(this.dishes().find((d) => d.category === c.id));
  }

  logoOf(): string { return this.api.fileUrl(this.hotel().logo) || 'images/logo.svg'; }

  /** QR codes me chhapne wala address */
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
  async updateHotel(patch: Partial<Hotel>, logo?: File | null): Promise<void> {
    const fd = new FormData();
    const map: Record<string, string> = { name: 'hotel_name', tagline: 'tagline', address: 'hotel_address', phone: 'phone_number', gstin: 'GSTIN', website: 'website' };
    for (const [k, v] of Object.entries(patch)) {
      if (map[k]) fd.append(map[k], String(v ?? ''));
      if (k === 'taxRate') fd.append('tax_rate', String(v));
      if (k === 'geoMode') fd.append('geo_mode', String(v));
      if (k === 'geoRadius') fd.append('geo_radius_m', String(v));
      if (k === 'lat') fd.append('latitude', v === null ? '' : String(v));
      if (k === 'lng') fd.append('longitude', v === null ? '' : String(v));
    }
    if (logo) fd.append('logo', logo);
    await this.api.put(API_CONSTANT.hotelMe, fd);
    await this.refresh();
  }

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
    // Pehle screen par badlo (turant dikhe), phir server se pakka karo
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

  /** Naya secret: purana chhapa hua QR band ho jata hai */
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
