import {
  API_CONSTANT,
  HttpService,
  Injectable,
  StaffSession,
  apiUrl,
  computed,
  inject,
  loadJson,
  saveJson,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5QXLLTL3.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// src/app/features/customer/data/menu.data.ts
var TINTS = ["#ffe9d2", "#ffe0d6", "#fff2c7", "#f6ecd6", "#fde1dc", "#f4e3d3", "#fff0c2", "#e3f1e0", "#e1edf5", "#efe3f4"];
var PLATE_IMAGE = "images/dishes/_plate.svg";
var ILLUSTRATIONS = [
  "paneer-tikka",
  "chicken-65",
  "spring-rolls",
  "hara-bhara-kabab",
  "crispy-corn",
  "paneer-butter-masala",
  "dal-makhani",
  "butter-chicken",
  "palak-paneer",
  "kadai-paneer",
  "chicken-biryani",
  "veg-biryani",
  "jeera-rice",
  "butter-naan",
  "garlic-naan",
  "tandoori-roti",
  "laccha-paratha",
  "margherita-pizza",
  "farmhouse-pizza",
  "hakka-noodles",
  "red-sauce-pasta",
  "gulab-jamun",
  "rasmalai",
  "brownie-sundae",
  "gajar-halwa",
  "mango-lassi",
  "lime-soda",
  "cold-coffee",
  "masala-chai"
];
var lowestPrice = (dish) => Math.min(...dish.portions.map((p) => p.price));

// src/app/features/customer/services/menu.service.ts
var SLUG_KEY = "byo-slug";
var emptyHotel = () => ({ slug: "", name: "", tagline: "", address: "", phone: "", gstin: "", taxRate: 0.05, website: "", logo: "", geoMode: "off", lat: null, lng: null, geoRadius: 150 });
var mapHotel = (h) => ({
  slug: h.hotel_slug,
  name: h.hotel_name,
  tagline: h.tagline ?? "",
  address: h.hotel_address,
  phone: h.phone_number,
  gstin: h.GSTIN ?? "",
  taxRate: Number(h.tax_rate),
  website: h.website ?? "",
  logo: h.logo ?? "",
  geoMode: h.geo_mode ?? "off",
  lat: h.latitude ?? null,
  lng: h.longitude ?? null,
  geoRadius: h.geo_radius_m ?? 150
});
var MenuService = class _MenuService {
  api = inject(HttpService);
  session = inject(StaffSession);
  _data = signal({ hotel: emptyHotel(), categories: [], dishes: [], tables: [] }, ...ngDevMode ? [{ debugName: "_data" }] : (
    /* istanbul ignore next */
    []
  ));
  slug = signal(loadJson(SLUG_KEY, ""), ...ngDevMode ? [{ debugName: "slug" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  loaded = signal(false, ...ngDevMode ? [{ debugName: "loaded" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  methods = signal([], ...ngDevMode ? [{ debugName: "methods" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Customer khud pay kar sakta hai ya counter par (server setting) */
  customerPay = signal(false, ...ngDevMode ? [{ debugName: "customerPay" }] : (
    /* istanbul ignore next */
    []
  ));
  hotel = computed(() => this._data().hotel, ...ngDevMode ? [{ debugName: "hotel" }] : (
    /* istanbul ignore next */
    []
  ));
  categories = computed(() => this._data().categories, ...ngDevMode ? [{ debugName: "categories" }] : (
    /* istanbul ignore next */
    []
  ));
  dishes = computed(() => this._data().dishes, ...ngDevMode ? [{ debugName: "dishes" }] : (
    /* istanbul ignore next */
    []
  ));
  tables = computed(() => [...this._data().tables].sort((a, b) => a.number - b.number), ...ngDevMode ? [{ debugName: "tables" }] : (
    /* istanbul ignore next */
    []
  ));
  base = computed(() => this.slug() ? `/h/${this.slug()}` : "/", ...ngDevMode ? [{ debugName: "base" }] : (
    /* istanbul ignore next */
    []
  ));
  dishMap = computed(() => Object.fromEntries(this._data().dishes.map((d) => [d.id, d])), ...ngDevMode ? [{ debugName: "dishMap" }] : (
    /* istanbul ignore next */
    []
  ));
  // ---------- loading ----------
  /** Slug ka menu server se laao. Staff login ho to tables ke secret bhi. */
  async load(slug, silent = false) {
    if (!slug)
      return false;
    if (!silent) {
      this.loading.set(true);
      this.error.set("");
    }
    try {
      const m = await this.api.get(apiUrl(API_CONSTANT.publicMenu, { slug }));
      const categories = m.categories.map((c, i) => ({ id: c.id, name: c.name, blurb: c.blurb, cover: "", tint: TINTS[i % TINTS.length] }));
      let tables = m.tables.map((t) => ({ id: 0, number: t.number, name: t.name, seats: t.seats, token: "" }));
      const staff = this.session.user();
      if (staff && staff.hotelSlug === slug) {
        try {
          tables = await this.fetchStaffTables();
        } catch {
        }
      }
      this._data.set({ hotel: mapHotel(m.hotel), categories, dishes: m.dishes, tables });
      this.methods.set(m.payment_methods);
      this.customerPay.set(m.settings.customerPay);
      this.slug.set(m.hotel.hotel_slug);
      saveJson(SLUG_KEY, m.hotel.hotel_slug);
      this.loaded.set(true);
      this.error.set("");
      return true;
    } catch (e) {
      if (!silent)
        this.error.set(e.message);
      return false;
    } finally {
      this.loading.set(false);
    }
  }
  refresh(silent = true) {
    return this.load(this.slug(), silent);
  }
  async fetchStaffTables() {
    const rows = await this.api.get(API_CONSTANT.tableList);
    return rows.map((t) => ({ id: t.pk_table_id, number: t.table_number, name: t.table_label ?? "", seats: t.seats, token: t.qr_token }));
  }
  // ---------- reading ----------
  dish(id) {
    return this.dishMap()[id];
  }
  category(id) {
    return this.categories().find((c) => c.id === id);
  }
  table(n) {
    return this._data().tables.find((t) => t.number === n);
  }
  seatsOf(n) {
    return this.table(n)?.seats ?? 0;
  }
  priceFrom(d) {
    return lowestPrice(d);
  }
  imageOf(d) {
    if (!d || !d.image)
      return PLATE_IMAGE;
    if (d.image.startsWith("data:") || d.image.startsWith("blob:"))
      return d.image;
    if (d.image.startsWith("/"))
      return this.api.fileUrl(d.image);
    return `images/dishes/${d.image}.svg`;
  }
  coverOf(c) {
    if (c.cover)
      return `images/dishes/${c.cover}.svg`;
    return this.imageOf(this.dishes().find((d) => d.category === c.id));
  }
  logoOf() {
    return this.api.fileUrl(this.hotel().logo) || "images/logo.svg";
  }
  /** QR codes me chhapne wala address */
  siteAddress() {
    const w = this._data().hotel.website.trim().replace(/\/+$/, "");
    return w || window.location.origin;
  }
  qrUrl(t) {
    return `${this.siteAddress()}/h/${this._data().hotel.slug}?t=${t.number}&k=${t.token}`;
  }
  usingLocalAddress() {
    return /localhost|127\.0\.0\.1|192\.168\.|10\.\d+\.|\.local\b/.test(this.siteAddress());
  }
  // ---------- writing (owner) ----------
  async updateHotel(patch, logo) {
    const fd = new FormData();
    const map = { name: "hotel_name", tagline: "tagline", address: "hotel_address", phone: "phone_number", gstin: "GSTIN", website: "website" };
    for (const [k, v] of Object.entries(patch)) {
      if (map[k])
        fd.append(map[k], String(v ?? ""));
      if (k === "taxRate")
        fd.append("tax_rate", String(v));
      if (k === "geoMode")
        fd.append("geo_mode", String(v));
      if (k === "geoRadius")
        fd.append("geo_radius_m", String(v));
      if (k === "lat")
        fd.append("latitude", v === null ? "" : String(v));
      if (k === "lng")
        fd.append("longitude", v === null ? "" : String(v));
    }
    if (logo)
      fd.append("logo", logo);
    await this.api.put(API_CONSTANT.hotelMe, fd);
    await this.refresh();
  }
  async saveDish(dish, photo) {
    const fd = new FormData();
    fd.append("fk_category_id", dish.category);
    fd.append("dish_name", dish.name);
    fd.append("description", dish.desc);
    fd.append("is_veg", String(dish.veg));
    fd.append("spicy_level", String(dish.spicy));
    fd.append("prep_minutes", String(dish.minutes));
    fd.append("is_bestseller", String(!!dish.bestseller));
    fd.append("is_available", String(dish.available));
    fd.append("portions", JSON.stringify(dish.portions.map((p) => ({
      pk_portion_id: /^\d+$/.test(p.id) ? Number(p.id) : void 0,
      portion_label: p.label,
      price: p.price
    }))));
    if (photo)
      fd.append("image", photo);
    else if (!dish.image)
      fd.append("remove_image", "true");
    else if (dish.image && !dish.image.startsWith("/") && !dish.image.startsWith("data:") && !dish.image.startsWith("blob:"))
      fd.append("illustration", dish.image);
    if (/^\d+$/.test(dish.id))
      await this.api.put(apiUrl(API_CONSTANT.dishUpdate, { id: dish.id }), fd);
    else
      await this.api.post(API_CONSTANT.dishCreate, fd);
    await this.refresh();
  }
  async deleteDish(id) {
    await this.api.delete(apiUrl(API_CONSTANT.dishDelete, { id }));
    await this.refresh();
  }
  async setAvailable(id, available) {
    this._data.update((d) => __spreadProps(__spreadValues({}, d), { dishes: d.dishes.map((x) => x.id === id ? __spreadProps(__spreadValues({}, x), { available }) : x) }));
    try {
      await this.api.patch(apiUrl(API_CONSTANT.dishAvailability, { id }), { is_available: available });
    } catch (e) {
      await this.refresh();
      throw e;
    }
  }
  async addCategory(name) {
    const row = await this.api.post(API_CONSTANT.categoryCreate, { category_name: name.trim() });
    await this.refresh();
    return this.category(String(row.pk_category_id)) ?? { id: String(row.pk_category_id), name: name.trim(), blurb: "", cover: "", tint: TINTS[0] };
  }
  async renameCategory(id, name) {
    const c = this.category(id);
    await this.api.put(apiUrl(API_CONSTANT.categoryUpdate, { id }), { category_name: name.trim() || c?.name, blurb: c?.blurb ?? "" });
    await this.refresh();
  }
  async deleteCategory(id) {
    await this.api.delete(apiUrl(API_CONSTANT.categoryDelete, { id }));
    await this.refresh();
  }
  async addTables(from, to, seats) {
    const rows = await this.api.post(API_CONSTANT.tableCreate, { from, to, seats });
    await this.refresh();
    return rows.length;
  }
  async updateTable(n, patch) {
    const t = this.table(n);
    if (!t)
      return;
    const body = {};
    if (patch.seats !== void 0)
      body["seats"] = patch.seats;
    if (patch.name !== void 0)
      body["table_label"] = patch.name;
    await this.api.put(apiUrl(API_CONSTANT.tableUpdate, { id: t.id }), body);
    await this.refresh();
  }
  /** Naya secret: purana chhapa hua QR band ho jata hai */
  async regenerateToken(n) {
    const t = this.table(n);
    if (!t)
      return;
    await this.api.post(apiUrl(API_CONSTANT.tableToken, { id: t.id }));
    await this.refresh();
  }
  async deleteTable(n) {
    const t = this.table(n);
    if (!t)
      return;
    await this.api.delete(apiUrl(API_CONSTANT.tableDelete, { id: t.id }));
    await this.refresh();
  }
  static \u0275fac = function MenuService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MenuService, factory: _MenuService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ILLUSTRATIONS,
  MenuService
};
//# sourceMappingURL=chunk-2AZBANIH.js.map
