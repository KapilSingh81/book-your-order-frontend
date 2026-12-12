import {
  NotificationService
} from "./chunk-55K2STA3.js";
import {
  ILLUSTRATIONS,
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  Component,
  CurrencyPipe,
  Input,
  Output,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5QXLLTL3.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// src/app/features/staff/admin/dish-editor/dish-editor.ts
var _c0 = () => [0, 1, 2, 3];
var _forTrack0 = ($index, $item) => $item.name;
var _forTrack1 = ($index, $item) => $item.id;
function DishEditor_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 54);
    \u0275\u0275domListener("click", function DishEditor_For_20_Template_button_click_0_listener() {
      const \u0275$index_35_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.applyPreset(\u0275$index_35_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r5.name);
  }
}
function DishEditor_For_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "li", 17)(1, "input", 55);
    \u0275\u0275domListener("input", function DishEditor_For_23_Template_input_input_1_listener($event) {
      const r_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setRow(r_r7.id, "label", $event.target.value));
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(2, "span", 56)(3, "span", 57);
    \u0275\u0275text(4, "\u20B9");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "input", 58);
    \u0275\u0275domListener("input", function DishEditor_For_23_Template_input_input_5_listener($event) {
      const r_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setRow(r_r7.id, "price", $event.target.value));
    });
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "button", 59);
    \u0275\u0275domListener("click", function DishEditor_For_23_Template_button_click_6_listener() {
      const r_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeRow(r_r7.id));
    });
    \u0275\u0275domElement(7, "i", 60);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const r_r7 = ctx.$implicit;
    const \u0275$index_41_r8 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275domProperty("value", r_r7.label);
    \u0275\u0275attribute("aria-label", "Size name " + (\u0275$index_41_r8 + 1));
    \u0275\u0275advance(4);
    \u0275\u0275domProperty("value", r_r7.price);
    \u0275\u0275attribute("aria-label", "Price " + (\u0275$index_41_r8 + 1));
    \u0275\u0275advance();
    \u0275\u0275domProperty("disabled", ctx_r3.rows().length === 1);
  }
}
function DishEditor_Conditional_35_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "i", 63);
  }
}
function DishEditor_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "li")(1, "button", 62);
    \u0275\u0275domListener("click", function DishEditor_Conditional_35_For_2_Template_button_click_1_listener() {
      const c_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCategory(c_r10.id));
    });
    \u0275\u0275domElementStart(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(4, DishEditor_Conditional_35_For_2_Conditional_4_Template, 1, 0, "i", 63);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const c_r10 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(c_r10.id === ctx_r3.category() ? "bg-forest-900/5 font-bold text-forest-900" : "text-ink");
    \u0275\u0275attribute("aria-selected", c_r10.id === ctx_r3.category());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r10.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r10.id === ctx_r3.category() ? 4 : -1);
  }
}
function DishEditor_Conditional_35_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 61);
    \u0275\u0275text(1, "No categories yet. Type one below and tap Add.");
    \u0275\u0275domElementEnd();
  }
}
function DishEditor_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "ul", 25);
    \u0275\u0275repeaterCreate(1, DishEditor_Conditional_35_For_2_Template, 5, 5, "li", null, _forTrack1, false, DishEditor_Conditional_35_ForEmpty_3_Template, 2, 0, "li", 61);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.categories());
  }
}
function DishEditor_For_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 64);
    \u0275\u0275domListener("click", function DishEditor_For_62_Template_button_click_0_listener() {
      const s_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.spicy.set(s_r12));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const s_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r3.spicy() === s_r12 ? "border-forest-900 bg-forest-900 text-white" : "border-line hover:border-forest-700");
    \u0275\u0275attribute("aria-checked", ctx_r3.spicy() === s_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r12 === 0 ? "Mild" : "\u{1F525}".repeat(s_r12));
  }
}
function DishEditor_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 65);
    \u0275\u0275domListener("click", function DishEditor_Conditional_87_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.choosePicture(""));
    });
    \u0275\u0275text(1, "Plain plate");
    \u0275\u0275domElementEnd();
  }
}
function DishEditor_Conditional_88_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "li")(1, "button", 66);
    \u0275\u0275domListener("click", function DishEditor_Conditional_88_For_2_Template_button_click_1_listener() {
      const n_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      ctx_r3.choosePicture(n_r16);
      return \u0275\u0275resetView(ctx_r3.showPictures.set(false));
    });
    \u0275\u0275domElement(2, "img", 67);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const n_r16 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.image() === n_r16 ? "bg-white ring-2 ring-forest-800" : "");
    \u0275\u0275attribute("aria-label", n_r16);
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", ctx_r3.pictureOf(n_r16), \u0275\u0275sanitizeUrl);
  }
}
function DishEditor_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "ul", 49);
    \u0275\u0275repeaterCreate(1, DishEditor_Conditional_88_For_2_Template, 3, 4, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.pictures);
  }
}
function DishEditor_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.error());
  }
}
var PRESETS = [
  { name: "Half + Full", rows: [["Half", ""], ["Full", ""]] },
  { name: "Regular", rows: [["Regular", ""]] },
  { name: "Small, Medium, Large", rows: [["Small", ""], ["Medium", ""], ["Large", ""]] },
  { name: "1 pc + 6 pcs", rows: [["1 pc", ""], ["6 pcs", ""]] }
];
var rowSeq = 0;
var rid = () => `p${Date.now().toString(36)}${rowSeq++}`;
var DishEditor = class _DishEditor {
  /** The dish to change, or "new" for a blank form, or null when closed. */
  dish = input(null, ...ngDevMode ? [{ debugName: "dish" }] : (
    /* istanbul ignore next */
    []
  ));
  closed = output();
  menu = inject(MenuService);
  notify = inject(NotificationService);
  categories = this.menu.categories;
  presets = PRESETS;
  pictures = ILLUSTRATIONS;
  open = computed(() => this.dish() !== null, ...ngDevMode ? [{ debugName: "open" }] : (
    /* istanbul ignore next */
    []
  ));
  name = signal("", ...ngDevMode ? [{ debugName: "name" }] : (
    /* istanbul ignore next */
    []
  ));
  category = signal("", ...ngDevMode ? [{ debugName: "category" }] : (
    /* istanbul ignore next */
    []
  ));
  veg = signal(true, ...ngDevMode ? [{ debugName: "veg" }] : (
    /* istanbul ignore next */
    []
  ));
  desc = signal("", ...ngDevMode ? [{ debugName: "desc" }] : (
    /* istanbul ignore next */
    []
  ));
  spicy = signal(0, ...ngDevMode ? [{ debugName: "spicy" }] : (
    /* istanbul ignore next */
    []
  ));
  minutes = signal("15", ...ngDevMode ? [{ debugName: "minutes" }] : (
    /* istanbul ignore next */
    []
  ));
  bestseller = signal(false, ...ngDevMode ? [{ debugName: "bestseller" }] : (
    /* istanbul ignore next */
    []
  ));
  available = signal(true, ...ngDevMode ? [{ debugName: "available" }] : (
    /* istanbul ignore next */
    []
  ));
  image = signal("", ...ngDevMode ? [{ debugName: "image" }] : (
    /* istanbul ignore next */
    []
  ));
  rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  newCategory = signal("", ...ngDevMode ? [{ debugName: "newCategory" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  showPictures = signal(false, ...ngDevMode ? [{ debugName: "showPictures" }] : (
    /* istanbul ignore next */
    []
  ));
  catOpen = signal(false, ...ngDevMode ? [{ debugName: "catOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedCategoryName = computed(() => this.categories().find((c) => c.id === this.category())?.name ?? "", ...ngDevMode ? [{ debugName: "selectedCategoryName" }] : (
    /* istanbul ignore next */
    []
  ));
  editingId = null;
  photo = null;
  previewUrl = null;
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
    /* istanbul ignore next */
    []
  ));
  keep = { rating: 0, votes: 0 };
  constructor() {
    effect(() => {
      const d = this.dish();
      if (d === null)
        return;
      untracked(() => {
        this.error.set("");
        this.photo = null;
        this.revokePreview();
        this.showPictures.set(false);
        this.catOpen.set(false);
        this.newCategory.set("");
        if (d === "new") {
          this.editingId = null;
          this.keep = { rating: 0, votes: 0 };
          this.name.set("");
          this.category.set(this.menu.categories()[0]?.id ?? "");
          this.veg.set(true);
          this.desc.set("");
          this.spicy.set(0);
          this.minutes.set("15");
          this.bestseller.set(false);
          this.available.set(true);
          this.image.set("");
          this.rows.set([{ id: rid(), label: "Half", price: "" }, { id: rid(), label: "Full", price: "" }]);
        } else {
          this.editingId = d.id;
          this.keep = { rating: d.rating, votes: d.votes };
          this.name.set(d.name);
          this.category.set(d.category);
          this.veg.set(d.veg);
          this.desc.set(d.desc);
          this.spicy.set(d.spicy);
          this.minutes.set(String(d.minutes));
          this.bestseller.set(!!d.bestseller);
          this.available.set(d.available);
          this.image.set(d.image);
          this.rows.set(d.portions.map((p) => ({ id: p.id, label: p.label, price: String(p.price) })));
        }
      });
    });
    effect(() => {
      const cats = this.menu.categories();
      untracked(() => {
        if (this.open() && !this.category() && cats.length) {
          this.category.set(cats[0].id);
        }
      });
    });
    effect(() => {
      document.body.style.overflow = this.open() ? "hidden" : "";
    });
  }
  revokePreview() {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
  }
  picture() {
    const i = this.image();
    if (!i)
      return "images/dishes/_plate.svg";
    if (i.startsWith("blob:") || i.startsWith("data:") || i.startsWith("/"))
      return this.menu.imageOf({ image: i });
    return `images/dishes/${i}.svg`;
  }
  pictureOf(n) {
    return `images/dishes/${n}.svg`;
  }
  applyPreset(i) {
    const old = this.rows();
    this.rows.set(PRESETS[i].rows.map(([label], k) => ({ id: rid(), label, price: old[k]?.price ?? "" })));
  }
  addRow() {
    this.rows.update((r) => [...r, { id: rid(), label: "", price: "" }]);
  }
  removeRow(id) {
    this.rows.update((r) => r.length > 1 ? r.filter((x) => x.id !== id) : r);
  }
  setRow(id, key, v) {
    const value = key === "price" ? v.replace(/[^\d.]/g, "").slice(0, 7) : v.slice(0, 24);
    this.rows.update((r) => r.map((x) => x.id === id ? __spreadProps(__spreadValues({}, x), { [key]: value }) : x));
  }
  setCategory(v) {
    this.category.set(v);
    this.catOpen.set(false);
  }
  async addCategory() {
    const n = this.newCategory().trim();
    if (!n)
      return;
    try {
      const c = await this.menu.addCategory(n);
      this.category.set(c.id);
      this.catOpen.set(false);
      this.newCategory.set("");
    } catch (e) {
      this.error.set(e.message);
    }
  }
  /** Built-in picture ya plain plate chuno (uploaded photo hat jati hai) */
  choosePicture(n) {
    this.photo = null;
    this.revokePreview();
    this.image.set(n);
  }
  resizeImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const max = 900;
        const k = Math.min(1, max / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * k));
        c.height = Math.max(1, Math.round(img.naturalHeight * k));
        const ctx = c.getContext("2d");
        if (!ctx) {
          reject(new Error("no canvas"));
          return;
        }
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((blob) => {
          if (!blob) {
            reject(new Error("no blob"));
            return;
          }
          resolve(new File([blob], "dish.jpg", { type: "image/jpeg" }));
        }, "image/jpeg", 0.85);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("decode failed"));
      };
      img.src = url;
    });
  }
  /** Photo ko chhota karke (max 900px) upload ke liye taiyaar karta hai. Server par 2 MB se badi photo nahi jaati. */
  async upload(e) {
    const input2 = e.target;
    const file = input2.files?.[0];
    input2.value = "";
    if (!file)
      return;
    try {
      let prepared;
      try {
        prepared = await this.resizeImage(file);
      } catch {
        if (file.type.startsWith("image/") && file.size <= 2 * 1024 * 1024) {
          prepared = file;
        } else {
          throw new Error("decode failed");
        }
      }
      if (prepared.size > 2 * 1024 * 1024) {
        this.error.set("Image must be 2 MB or smaller.");
        return;
      }
      this.revokePreview();
      this.photo = prepared;
      this.previewUrl = URL.createObjectURL(prepared);
      this.image.set(this.previewUrl);
      this.showPictures.set(false);
      this.error.set("");
    } catch {
      this.error.set("That picture could not be read. Try a JPG or PNG photo under 2 MB.");
    }
  }
  async save() {
    const name = this.name().trim();
    if (!name) {
      this.error.set("Give the dish a name.");
      return;
    }
    if (!this.category() && this.newCategory().trim()) {
      await this.addCategory();
    }
    if (!this.category()) {
      this.error.set("Choose or add a category.");
      return;
    }
    const portions = [];
    const seen = /* @__PURE__ */ new Set();
    for (const r of this.rows()) {
      const price = Number(r.price);
      const label = r.label.trim();
      if (!label || !(price > 0)) {
        this.error.set("Every size needs a name and a price above zero, e.g. Half 150, Full 300.");
        return;
      }
      if (seen.has(label.toLowerCase())) {
        this.error.set(`The size "${label}" is added twice.`);
        return;
      }
      seen.add(label.toLowerCase());
      portions.push({ id: r.id, label, price: Math.round(price * 100) / 100 });
    }
    const dish = {
      id: this.editingId ?? "new",
      name,
      desc: this.desc().trim(),
      category: this.category(),
      veg: this.veg(),
      rating: this.keep.rating,
      votes: this.keep.votes,
      minutes: Math.max(1, Math.min(120, Math.round(Number(this.minutes()) || 15))),
      spicy: this.spicy(),
      bestseller: this.bestseller(),
      available: this.available(),
      portions,
      image: this.image()
    };
    this.saving.set(true);
    try {
      await this.menu.saveDish(dish, this.photo);
      this.notify.success(`${name} is saved. Guests see it right away.`, this.editingId ? "Dish updated" : "Dish added");
      this.closed.emit();
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.saving.set(false);
    }
  }
  static \u0275fac = function DishEditor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DishEditor)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DishEditor, selectors: [["app-dish-editor"]], inputs: { dish: [1, "dish"] }, outputs: { closed: "closed" }, decls: 95, vars: 33, consts: [["fileInput", ""], [1, "fixed", "inset-0", "z-50", "transition-[visibility]", 3, "keydown.escape"], ["aria-hidden", "true", 1, "absolute", "inset-0", "bg-forest-950/60", "backdrop-blur-[2px]", "transition-opacity", "duration-300", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "de-title", 1, "absolute", "inset-x-0", "bottom-0", "flex", "h-[92dvh]", "max-h-[92dvh]", "flex-col", "overflow-clip", "rounded-t-[28px]", "bg-white", "shadow-2xl", "transition-transform", "duration-300", "ease-out", "md:inset-y-0", "md:left-auto", "md:right-0", "md:h-auto", "md:max-h-none", "md:w-[540px]", "md:rounded-none", "md:rounded-l-[28px]"], [1, "flex", "shrink-0", "items-center", "justify-between", "border-b", "border-line", "px-5", "py-4"], ["id", "de-title", 1, "font-display", "text-xl", "font-extrabold"], ["type", "button", "aria-label", "Close", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "bg-paper", "hover:bg-line", 3, "click"], [1, "fa-solid", "fa-xmark"], [1, "min-h-0", "flex-1", "space-y-5", "overflow-y-auto", "overscroll-contain", "px-5", "py-5"], [1, "block"], [1, "text-sm", "font-semibold"], ["id", "dish-name", "type", "text", "maxlength", "60", "placeholder", "e.g. Paneer Tikka", 1, "mt-1.5", "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "outline-none", "transition", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "min-w-0"], [1, "text-xs", "text-muted"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-full", "border", "border-line", "px-3", "py-1.5", "text-xs", "font-bold", "transition", "hover:border-forest-700", "hover:bg-paper"], [1, "mt-3", "space-y-2"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "mt-2", "inline-flex", "h-10", "items-center", "gap-2", "rounded-full", "px-4", "text-sm", "font-bold", "text-forest-800", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-plus", "text-xs"], [1, "grid", "gap-4", "sm:grid-cols-2"], [1, "relative", "block"], ["type", "button", "aria-haspopup", "listbox", 1, "mt-1.5", "flex", "h-12", "w-full", "items-center", "justify-between", "gap-2", "rounded-2xl", "border", "border-line", "bg-paper", "px-3.5", "text-left", "text-sm", "outline-none", "transition", "focus:border-forest-700", "focus:bg-white", 3, "click"], [1, "truncate"], [1, "fa-solid", "fa-chevron-down", "shrink-0", "text-xs", "text-muted", "transition-transform"], ["role", "listbox", "aria-label", "Categories", 1, "absolute", "left-0", "right-0", "top-full", "z-20", "mt-1.5", "max-h-48", "overflow-y-auto", "rounded-2xl", "border", "border-line", "bg-white", "p-1.5", "shadow-xl"], ["role", "radiogroup", "aria-label", "Veg or non-veg", 1, "mt-1.5", "grid", "grid-cols-2", "gap-2"], ["type", "button", "role", "radio", 1, "flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "border-2", "text-sm", "font-bold", "transition", 3, "click"], [1, "h-3", "w-3", "rounded-full", "bg-leaf"], [1, "h-3", "w-3", "rounded-full", "bg-red-700"], [1, "flex", "gap-2"], ["type", "text", "maxlength", "30", "placeholder", "Or add a new category, e.g. Chinese", "aria-label", "New category name", 1, "h-11", "min-w-0", "flex-1", "rounded-xl", "border", "border-dashed", "border-line", "bg-white", "px-3", "text-sm", "outline-none", "focus:border-forest-700", 3, "input", "keydown.enter", "value"], ["type", "button", 1, "h-11", "shrink-0", "rounded-xl", "bg-paper", "px-4", "text-sm", "font-bold", "hover:bg-line", 3, "click"], [1, "font-normal", "text-muted"], ["rows", "2", "maxlength", "160", "placeholder", "Smoky paneer with capsicum, served with mint chutney.", 1, "mt-1.5", "w-full", "resize-none", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "py-3", "text-sm", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["role", "radiogroup", "aria-label", "Spice level", 1, "mt-1.5", "grid", "grid-cols-4", "gap-1.5"], ["type", "button", "role", "radio", 1, "h-11", "rounded-xl", "border", "text-xs", "font-bold", "transition", 3, "class"], ["type", "text", "inputmode", "numeric", 1, "mt-1.5", "h-11", "w-full", "rounded-xl", "border", "border-line", "bg-paper", "px-3", "text-sm", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "flex", "flex-wrap", "gap-x-6", "gap-y-2"], [1, "flex", "cursor-pointer", "items-center", "gap-2", "text-sm", "font-semibold"], ["type", "checkbox", 1, "h-4", "w-4", "accent-forest-800", 3, "change", "checked"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "gap-4", "sm:flex-nowrap"], ["alt", "", "width", "80", "height", "80", 1, "h-20", "w-20", "shrink-0", "rounded-2xl", "bg-paper", "object-contain", "p-1", 3, "src"], [1, "flex", "min-w-0", "flex-wrap", "gap-2"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "gap-2", "rounded-full", "bg-forest-900", "px-4", "text-sm", "font-bold", "text-white", "hover:bg-forest-800", 3, "click"], [1, "fa-solid", "fa-camera", "text-xs"], ["type", "file", "accept", "image/*", 1, "hidden", 3, "change"], ["type", "button", 1, "h-10", "rounded-full", "px-4", "text-sm", "font-bold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], ["type", "button", 1, "h-10", "rounded-full", "px-4", "text-sm", "font-semibold", "text-muted", "hover:bg-paper"], [1, "mt-3", "grid", "max-h-52", "grid-cols-4", "gap-2", "overflow-y-auto", "rounded-2xl", "bg-paper", "p-2", "sm:grid-cols-6"], ["role", "alert", 1, "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "font-semibold", "text-chili-600"], [1, "flex", "shrink-0", "gap-3", "border-t", "border-line", "bg-white", "px-5", "pb-[max(1.25rem,env(safe-area-inset-bottom))]", "pt-4"], ["type", "button", 1, "h-12", "rounded-2xl", "px-5", "font-semibold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], ["type", "button", 1, "h-12", "flex-1", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "shadow-[0_6px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", "disabled:opacity-60", 3, "click", "disabled"], ["type", "button", 1, "rounded-full", "border", "border-line", "px-3", "py-1.5", "text-xs", "font-bold", "transition", "hover:border-forest-700", "hover:bg-paper", 3, "click"], ["type", "text", "placeholder", "Size, e.g. Half", 1, "h-11", "min-w-0", "flex-1", "rounded-xl", "border", "border-line", "bg-paper", "px-3", "text-sm", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "relative", "w-28", "shrink-0"], [1, "absolute", "left-3", "top-1/2", "-translate-y-1/2", "text-sm", "text-muted"], ["type", "text", "inputmode", "decimal", "placeholder", "150", 1, "h-11", "w-full", "rounded-xl", "border", "border-line", "bg-paper", "pl-7", "pr-3", "text-sm", "tabular-nums", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], ["type", "button", "aria-label", "Remove this size", 1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-xl", "text-muted", "hover:bg-chili-500/10", "hover:text-chili-600", "disabled:opacity-30", 3, "click", "disabled"], [1, "fa-solid", "fa-trash-can", "text-sm"], [1, "px-3", "py-2.5", "text-xs", "text-muted"], ["type", "button", "role", "option", 1, "flex", "w-full", "items-center", "justify-between", "rounded-xl", "px-3", "py-2.5", "text-left", "text-sm", "transition", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-check", "text-xs", "text-forest-800"], ["type", "button", "role", "radio", 1, "h-11", "rounded-xl", "border", "text-xs", "font-bold", "transition", 3, "click"], ["type", "button", 1, "h-10", "rounded-full", "px-4", "text-sm", "font-semibold", "text-muted", "hover:bg-paper", 3, "click"], ["type", "button", 1, "block", "w-full", "rounded-xl", "p-1", "transition", "hover:bg-white", 3, "click"], ["alt", "", "loading", "lazy", 1, "aspect-square", "w-full", "object-contain", 3, "src"]], template: function DishEditor_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275domElementStart(0, "div", 1);
      \u0275\u0275domListener("keydown.escape", function DishEditor_Template_div_keydown_escape_0_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElementStart(1, "div", 2);
      \u0275\u0275domListener("click", function DishEditor_Template_div_click_1_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "aside", 3)(3, "div", 4)(4, "h2", 5);
      \u0275\u0275text(5);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(6, "button", 6);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_6_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275domElement(7, "i", 7);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(8, "div", 8)(9, "label", 9)(10, "span", 10);
      \u0275\u0275text(11, "Dish name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(12, "input", 11);
      \u0275\u0275domListener("input", function DishEditor_Template_input_input_12_listener($event) {
        return ctx.name.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(13, "fieldset", 12)(14, "legend", 10);
      \u0275\u0275text(15, "Sizes and prices");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "p", 13);
      \u0275\u0275text(17, "For example Half 150 and Full 300. Guests pick one size, and each size is billed at its own price.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "div", 14);
      \u0275\u0275repeaterCreate(19, DishEditor_For_20_Template, 2, 1, "button", 15, _forTrack0);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "ul", 16);
      \u0275\u0275repeaterCreate(22, DishEditor_For_23_Template, 8, 5, "li", 17, _forTrack1);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(24, "button", 18);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_24_listener() {
        return ctx.addRow();
      });
      \u0275\u0275domElement(25, "i", 19);
      \u0275\u0275text(26, " Add another size");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(27, "div", 20)(28, "div", 21)(29, "span", 10);
      \u0275\u0275text(30, "Category");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(31, "button", 22);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_31_listener() {
        return ctx.catOpen.set(!ctx.catOpen());
      });
      \u0275\u0275domElementStart(32, "span", 23);
      \u0275\u0275text(33);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(34, "i", 24);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(35, DishEditor_Conditional_35_Template, 4, 1, "ul", 25);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(36, "div")(37, "span", 10);
      \u0275\u0275text(38, "Type");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(39, "div", 26)(40, "button", 27);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_40_listener() {
        return ctx.veg.set(true);
      });
      \u0275\u0275domElement(41, "span", 28);
      \u0275\u0275text(42, " Veg");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(43, "button", 27);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_43_listener() {
        return ctx.veg.set(false);
      });
      \u0275\u0275domElement(44, "span", 29);
      \u0275\u0275text(45, " Non-veg");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(46, "div", 30)(47, "input", 31);
      \u0275\u0275domListener("input", function DishEditor_Template_input_input_47_listener($event) {
        return ctx.newCategory.set($event.target.value);
      })("keydown.enter", function DishEditor_Template_input_keydown_enter_47_listener() {
        return ctx.addCategory();
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(48, "button", 32);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_48_listener() {
        return ctx.addCategory();
      });
      \u0275\u0275text(49, "Add");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(50, "label", 9)(51, "span", 10);
      \u0275\u0275text(52, "Description ");
      \u0275\u0275domElementStart(53, "span", 33);
      \u0275\u0275text(54, "(optional)");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(55, "textarea", 34);
      \u0275\u0275domListener("input", function DishEditor_Template_textarea_input_55_listener($event) {
        return ctx.desc.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(56, "div", 20)(57, "div")(58, "span", 10);
      \u0275\u0275text(59, "Spice");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(60, "div", 35);
      \u0275\u0275repeaterCreate(61, DishEditor_For_62_Template, 2, 4, "button", 36, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(63, "label", 9)(64, "span", 10);
      \u0275\u0275text(65, "Ready in (minutes)");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(66, "input", 37);
      \u0275\u0275domListener("input", function DishEditor_Template_input_input_66_listener($event) {
        return ctx.minutes.set($event.target.value.replace(/[^\d]/g, ""));
      });
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(67, "div", 38)(68, "label", 39)(69, "input", 40);
      \u0275\u0275domListener("change", function DishEditor_Template_input_change_69_listener($event) {
        return ctx.available.set($event.target.checked);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275text(70, " Available today");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(71, "label", 39)(72, "input", 40);
      \u0275\u0275domListener("change", function DishEditor_Template_input_change_72_listener($event) {
        return ctx.bestseller.set($event.target.checked);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275text(73, " Show as bestseller");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(74, "div")(75, "span", 10);
      \u0275\u0275text(76, "Picture");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(77, "div", 41);
      \u0275\u0275domElement(78, "img", 42);
      \u0275\u0275domElementStart(79, "div", 43)(80, "button", 44);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_80_listener() {
        \u0275\u0275restoreView(_r1);
        const fileInput_r13 = \u0275\u0275reference(84);
        return \u0275\u0275resetView(fileInput_r13.click());
      });
      \u0275\u0275domElement(81, "i", 45);
      \u0275\u0275text(82, " Upload photo");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "input", 46, 0);
      \u0275\u0275domListener("change", function DishEditor_Template_input_change_83_listener($event) {
        return ctx.upload($event);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(85, "button", 47);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_85_listener() {
        return ctx.showPictures.set(!ctx.showPictures());
      });
      \u0275\u0275text(86, "Pick an illustration");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(87, DishEditor_Conditional_87_Template, 2, 0, "button", 48);
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(88, DishEditor_Conditional_88_Template, 3, 0, "ul", 49);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(89, DishEditor_Conditional_89_Template, 2, 1, "p", 50);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(90, "div", 51)(91, "button", 52);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_91_listener() {
        return ctx.closed.emit();
      });
      \u0275\u0275text(92, "Cancel");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(93, "button", 53);
      \u0275\u0275domListener("click", function DishEditor_Template_button_click_93_listener() {
        return ctx.save();
      });
      \u0275\u0275text(94);
      \u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275classMap(ctx.open() ? "visible" : "invisible delay-300");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.open() ? "opacity-100" : "opacity-0");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.open() ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.dish() === "new" ? "Add a dish" : "Edit dish");
      \u0275\u0275advance(7);
      \u0275\u0275domProperty("value", ctx.name());
      \u0275\u0275advance(7);
      \u0275\u0275repeater(ctx.presets);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.rows());
      \u0275\u0275advance(9);
      \u0275\u0275attribute("aria-expanded", ctx.catOpen());
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.selectedCategoryName() ? "font-semibold text-ink" : "text-muted");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.selectedCategoryName() || (ctx.categories().length ? "Select category" : "Add a category below"), " ");
      \u0275\u0275advance();
      \u0275\u0275classProp("rotate-180", ctx.catOpen());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.catOpen() ? 35 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275classMap(ctx.veg() ? "border-leaf bg-leaf/10" : "border-line");
      \u0275\u0275attribute("aria-checked", ctx.veg());
      \u0275\u0275advance(3);
      \u0275\u0275classMap(!ctx.veg() ? "border-red-700 bg-red-700/10" : "border-line");
      \u0275\u0275attribute("aria-checked", !ctx.veg());
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.newCategory());
      \u0275\u0275advance(8);
      \u0275\u0275domProperty("value", ctx.desc());
      \u0275\u0275advance(6);
      \u0275\u0275repeater(\u0275\u0275pureFunction0(32, _c0));
      \u0275\u0275advance(5);
      \u0275\u0275domProperty("value", ctx.minutes());
      \u0275\u0275advance(3);
      \u0275\u0275domProperty("checked", ctx.available());
      \u0275\u0275advance(3);
      \u0275\u0275domProperty("checked", ctx.bestseller());
      \u0275\u0275advance(6);
      \u0275\u0275domProperty("src", ctx.picture(), \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.image() ? 87 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showPictures() ? 88 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 89 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.saving() ? "Saving..." : "Save dish");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DishEditor, [{
    type: Component,
    args: [{ selector: "app-dish-editor", template: `<div class="fixed inset-0 z-50 transition-[visibility]" [class]="open() ? 'visible' : 'invisible delay-300'" (keydown.escape)="closed.emit()">
  <div class="absolute inset-0 bg-forest-950/60 backdrop-blur-[2px] transition-opacity duration-300" [class]="open() ? 'opacity-100' : 'opacity-0'" (click)="closed.emit()" aria-hidden="true"></div>

  <aside role="dialog" aria-modal="true" aria-labelledby="de-title" class="absolute inset-x-0 bottom-0 flex h-[92dvh] max-h-[92dvh] flex-col overflow-clip rounded-t-[28px] bg-white shadow-2xl transition-transform duration-300 ease-out md:inset-y-0 md:left-auto md:right-0 md:h-auto md:max-h-none md:w-[540px] md:rounded-none md:rounded-l-[28px]"
    [class]="open() ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'">
    <div class="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
      <h2 id="de-title" class="font-display text-xl font-extrabold">{{ dish() === 'new' ? 'Add a dish' : 'Edit dish' }}</h2>
      <button type="button" (click)="closed.emit()" class="grid h-10 w-10 place-items-center rounded-full bg-paper hover:bg-line" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
    </div>

    <div class="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5">
      <label class="block">
        <span class="text-sm font-semibold">Dish name</span>
        <input id="dish-name" type="text" maxlength="60" [value]="name()" (input)="name.set($any($event.target).value)" placeholder="e.g. Paneer Tikka" class="mt-1.5 h-12 w-full rounded-2xl border border-line bg-paper px-4 outline-none transition focus:border-forest-700 focus:bg-white" />
      </label>

      <fieldset class="min-w-0">
        <legend class="text-sm font-semibold">Sizes and prices</legend>
        <p class="text-xs text-muted">For example Half 150 and Full 300. Guests pick one size, and each size is billed at its own price.</p>
        <div class="mt-2 flex flex-wrap gap-1.5">
          @for (p of presets; track p.name; let i = $index) {
            <button type="button" (click)="applyPreset(i)" class="rounded-full border border-line px-3 py-1.5 text-xs font-bold transition hover:border-forest-700 hover:bg-paper">{{ p.name }}</button>
          }
        </div>
        <ul class="mt-3 space-y-2">
          @for (r of rows(); track r.id; let i = $index) {
            <li class="flex items-center gap-2">
              <input type="text" [value]="r.label" (input)="setRow(r.id, 'label', $any($event.target).value)" [attr.aria-label]="'Size name ' + (i + 1)" placeholder="Size, e.g. Half" class="h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-sm outline-none focus:border-forest-700 focus:bg-white" />
              <span class="relative w-28 shrink-0">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">\u20B9</span>
                <input type="text" inputmode="decimal" [value]="r.price" (input)="setRow(r.id, 'price', $any($event.target).value)" [attr.aria-label]="'Price ' + (i + 1)" placeholder="150" class="h-11 w-full rounded-xl border border-line bg-paper pl-7 pr-3 text-sm tabular-nums outline-none focus:border-forest-700 focus:bg-white" />
              </span>
              <button type="button" (click)="removeRow(r.id)" [disabled]="rows().length === 1" class="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-chili-500/10 hover:text-chili-600 disabled:opacity-30" aria-label="Remove this size"><i class="fa-solid fa-trash-can text-sm"></i></button>
            </li>
          }
        </ul>
        <button type="button" (click)="addRow()" class="mt-2 inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold text-forest-800 ring-1 ring-line hover:bg-paper"><i class="fa-solid fa-plus text-xs"></i> Add another size</button>
      </fieldset>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="relative block">
          <span class="text-sm font-semibold">Category</span>
          <button
            type="button"
            (click)="catOpen.set(!catOpen())"
            [attr.aria-expanded]="catOpen()"
            aria-haspopup="listbox"
            class="mt-1.5 flex h-12 w-full items-center justify-between gap-2 rounded-2xl border border-line bg-paper px-3.5 text-left text-sm outline-none transition focus:border-forest-700 focus:bg-white"
          >
            <span class="truncate" [class]="selectedCategoryName() ? 'font-semibold text-ink' : 'text-muted'">
              {{ selectedCategoryName() || (categories().length ? 'Select category' : 'Add a category below') }}
            </span>
            <i class="fa-solid fa-chevron-down shrink-0 text-xs text-muted transition-transform" [class.rotate-180]="catOpen()"></i>
          </button>
          @if (catOpen()) {
            <ul role="listbox" aria-label="Categories" class="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-48 overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-xl">
              @for (c of categories(); track c.id) {
                <li>
                  <button
                    type="button"
                    role="option"
                    [attr.aria-selected]="c.id === category()"
                    (click)="setCategory(c.id)"
                    class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-paper"
                    [class]="c.id === category() ? 'bg-forest-900/5 font-bold text-forest-900' : 'text-ink'"
                  >
                    <span class="truncate">{{ c.name }}</span>
                    @if (c.id === category()) { <i class="fa-solid fa-check text-xs text-forest-800"></i> }
                  </button>
                </li>
              } @empty {
                <li class="px-3 py-2.5 text-xs text-muted">No categories yet. Type one below and tap Add.</li>
              }
            </ul>
          }
        </div>
        <div>
          <span class="text-sm font-semibold">Type</span>
          <div class="mt-1.5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Veg or non-veg">
            <button type="button" role="radio" [attr.aria-checked]="veg()" (click)="veg.set(true)" class="flex h-12 items-center justify-center gap-2 rounded-2xl border-2 text-sm font-bold transition" [class]="veg() ? 'border-leaf bg-leaf/10' : 'border-line'"><span class="h-3 w-3 rounded-full bg-leaf"></span> Veg</button>
            <button type="button" role="radio" [attr.aria-checked]="!veg()" (click)="veg.set(false)" class="flex h-12 items-center justify-center gap-2 rounded-2xl border-2 text-sm font-bold transition" [class]="!veg() ? 'border-red-700 bg-red-700/10' : 'border-line'"><span class="h-3 w-3 rounded-full bg-red-700"></span> Non-veg</button>
          </div>
        </div>
      </div>
      <div class="flex gap-2">
        <input type="text" [value]="newCategory()" (input)="newCategory.set($any($event.target).value)" (keydown.enter)="addCategory()" maxlength="30" placeholder="Or add a new category, e.g. Chinese" class="h-11 min-w-0 flex-1 rounded-xl border border-dashed border-line bg-white px-3 text-sm outline-none focus:border-forest-700" aria-label="New category name" />
        <button type="button" (click)="addCategory()" class="h-11 shrink-0 rounded-xl bg-paper px-4 text-sm font-bold hover:bg-line">Add</button>
      </div>

      <label class="block">
        <span class="text-sm font-semibold">Description <span class="font-normal text-muted">(optional)</span></span>
        <textarea rows="2" maxlength="160" [value]="desc()" (input)="desc.set($any($event.target).value)" placeholder="Smoky paneer with capsicum, served with mint chutney." class="mt-1.5 w-full resize-none rounded-2xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-forest-700 focus:bg-white"></textarea>
      </label>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <span class="text-sm font-semibold">Spice</span>
          <div class="mt-1.5 grid grid-cols-4 gap-1.5" role="radiogroup" aria-label="Spice level">
            @for (s of [0, 1, 2, 3]; track s) {
              <button type="button" role="radio" [attr.aria-checked]="spicy() === s" (click)="spicy.set($any(s))" class="h-11 rounded-xl border text-xs font-bold transition" [class]="spicy() === s ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-700'">{{ s === 0 ? 'Mild' : '\u{1F525}'.repeat(s) }}</button>
            }
          </div>
        </div>
        <label class="block">
          <span class="text-sm font-semibold">Ready in (minutes)</span>
          <input type="text" inputmode="numeric" [value]="minutes()" (input)="minutes.set($any($event.target).value.replace(/[^\\d]/g, ''))" class="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm outline-none focus:border-forest-700 focus:bg-white" />
        </label>
      </div>

      <div class="flex flex-wrap gap-x-6 gap-y-2">
        <label class="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" class="h-4 w-4 accent-forest-800" [checked]="available()" (change)="available.set($any($event.target).checked)" /> Available today</label>
        <label class="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" class="h-4 w-4 accent-forest-800" [checked]="bestseller()" (change)="bestseller.set($any($event.target).checked)" /> Show as bestseller</label>
      </div>

      <div>
        <span class="text-sm font-semibold">Picture</span>
        <div class="mt-1.5 flex flex-wrap items-center gap-4 sm:flex-nowrap">
          <img [src]="picture()" alt="" class="h-20 w-20 shrink-0 rounded-2xl bg-paper object-contain p-1" width="80" height="80" />
          <div class="flex min-w-0 flex-wrap gap-2">
            <button type="button" (click)="fileInput.click()" class="inline-flex h-10 items-center gap-2 rounded-full bg-forest-900 px-4 text-sm font-bold text-white hover:bg-forest-800"><i class="fa-solid fa-camera text-xs"></i> Upload photo</button>
            <input #fileInput type="file" accept="image/*" class="hidden" (change)="upload($event)" />
            <button type="button" (click)="showPictures.set(!showPictures())" class="h-10 rounded-full px-4 text-sm font-bold ring-1 ring-line hover:bg-paper">Pick an illustration</button>
            @if (image()) { <button type="button" (click)="choosePicture('')" class="h-10 rounded-full px-4 text-sm font-semibold text-muted hover:bg-paper">Plain plate</button> }
          </div>
        </div>
        @if (showPictures()) {
          <ul class="mt-3 grid max-h-52 grid-cols-4 gap-2 overflow-y-auto rounded-2xl bg-paper p-2 sm:grid-cols-6">
            @for (n of pictures; track n) {
              <li><button type="button" (click)="choosePicture(n); showPictures.set(false)" class="block w-full rounded-xl p-1 transition hover:bg-white" [class]="image() === n ? 'bg-white ring-2 ring-forest-800' : ''" [attr.aria-label]="n"><img [src]="pictureOf(n)" alt="" loading="lazy" class="aspect-square w-full object-contain" /></button></li>
            }
          </ul>
        }
      </div>

      @if (error()) { <p class="rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600" role="alert">{{ error() }}</p> }
    </div>

    <div class="flex shrink-0 gap-3 border-t border-line bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
      <button type="button" (click)="closed.emit()" class="h-12 rounded-2xl px-5 font-semibold ring-1 ring-line hover:bg-paper">Cancel</button>
      <button type="button" (click)="save()" [disabled]="saving()" class="h-12 flex-1 rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 shadow-[0_6px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none disabled:opacity-60">{{ saving() ? 'Saving...' : 'Save dish' }}</button>
    </div>
  </aside>
</div>
` }]
  }], () => [], { dish: [{ type: Input, args: [{ isSignal: true, alias: "dish", required: false }] }], closed: [{ type: Output, args: ["closed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DishEditor, { className: "DishEditor", filePath: "src/app/features/staff/admin/dish-editor/dish-editor.ts", lineNumber: 23 });
})();

// src/app/features/staff/admin/menu-admin/menu-admin.ts
var _forTrack02 = ($index, $item) => $item.id;
function MenuAdmin_For_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function MenuAdmin_For_21_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const s_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeCategory(s_r2.id, s_r2.name));
    });
    \u0275\u0275text(1, "Delete empty category");
    \u0275\u0275elementEnd();
  }
}
function MenuAdmin_For_21_For_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
}
function MenuAdmin_For_21_For_9_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "b", 39);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r5.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(4, 2, p_r5.price, "INR", "symbol-narrow", "1.0-0"));
  }
}
function MenuAdmin_For_21_For_9_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Delete? ");
  }
}
function MenuAdmin_For_21_For_9_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 38);
  }
}
function MenuAdmin_For_21_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 24);
    \u0275\u0275element(1, "img", 25);
    \u0275\u0275elementStart(2, "div", 26)(3, "p", 27);
    \u0275\u0275element(4, "span", 28);
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, MenuAdmin_For_21_For_9_Conditional_7_Template, 1, 0, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 31);
    \u0275\u0275repeaterCreate(9, MenuAdmin_For_21_For_9_For_10_Template, 5, 7, "span", null, _forTrack02);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 32)(12, "button", 33);
    \u0275\u0275listener("click", function MenuAdmin_For_21_For_9_Template_button_click_12_listener() {
      const d_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggle(d_r6));
    });
    \u0275\u0275element(13, "span", 34);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 35);
    \u0275\u0275listener("click", function MenuAdmin_For_21_For_9_Template_button_click_15_listener() {
      const d_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.editing.set(d_r6));
    });
    \u0275\u0275element(16, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 37);
    \u0275\u0275listener("click", function MenuAdmin_For_21_For_9_Template_button_click_17_listener() {
      const d_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(d_r6));
    });
    \u0275\u0275conditionalCreate(18, MenuAdmin_For_21_For_9_Conditional_18_Template, 1, 0)(19, MenuAdmin_For_21_For_9_Conditional_19_Template, 1, 0, "i", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-70", !d_r6.available);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.img(d_r6), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(d_r6.veg ? "bg-leaf" : "bg-red-700");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r6.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r6.bestseller ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(d_r6.portions);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(d_r6.available ? "bg-leaf/10 text-leaf ring-leaf/30" : "bg-paper text-muted ring-line");
    \u0275\u0275attribute("aria-checked", d_r6.available)("aria-label", (d_r6.available ? "Mark sold out: " : "Mark available: ") + d_r6.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(d_r6.available ? "bg-leaf" : "bg-muted/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", d_r6.available ? "Available" : "Currently unavailable", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Edit " + d_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r2.confirmDelete() === d_r6.id ? "bg-chili-500 px-3 text-white ring-chili-500" : "w-10 text-muted ring-line hover:bg-chili-500/10 hover:text-chili-600");
    \u0275\u0275attribute("aria-label", (ctx_r2.confirmDelete() === d_r6.id ? "Confirm delete " : "Delete ") + d_r6.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.confirmDelete() === d_r6.id ? 18 : 19);
  }
}
function MenuAdmin_For_21_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 22);
    \u0275\u0275text(1, "No dishes here yet.");
    \u0275\u0275elementEnd();
  }
}
function MenuAdmin_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 14)(1, "div", 16)(2, "h2", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, MenuAdmin_For_21_Conditional_6_Template, 2, 0, "button", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul", 20);
    \u0275\u0275repeaterCreate(8, MenuAdmin_For_21_For_9_Template, 20, 19, "li", 21, _forTrack02);
    \u0275\u0275conditionalCreate(10, MenuAdmin_For_21_Conditional_10_Template, 2, 0, "li", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275attribute("aria-label", s_r2.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", s_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.dishes.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r2.dishes.length === 0 ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r2.dishes);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r2.dishes.length === 0 ? 10 : -1);
  }
}
var MenuAdmin = class _MenuAdmin {
  menu = inject(MenuService);
  notify = inject(NotificationService);
  q = signal("", ...ngDevMode ? [{ debugName: "q" }] : (
    /* istanbul ignore next */
    []
  ));
  editing = signal(null, ...ngDevMode ? [{ debugName: "editing" }] : (
    /* istanbul ignore next */
    []
  ));
  confirmDelete = signal(null, ...ngDevMode ? [{ debugName: "confirmDelete" }] : (
    /* istanbul ignore next */
    []
  ));
  newCat = signal("", ...ngDevMode ? [{ debugName: "newCat" }] : (
    /* istanbul ignore next */
    []
  ));
  sections = computed(() => {
    const term = this.q().trim().toLowerCase();
    return this.menu.categories().map((c) => __spreadProps(__spreadValues({}, c), { dishes: this.menu.dishes().filter((d) => d.category === c.id && (!term || d.name.toLowerCase().includes(term))) })).filter((s) => s.dishes.length > 0 || !term && true);
  }, ...ngDevMode ? [{ debugName: "sections" }] : (
    /* istanbul ignore next */
    []
  ));
  count = computed(() => this.menu.dishes().length, ...ngDevMode ? [{ debugName: "count" }] : (
    /* istanbul ignore next */
    []
  ));
  img(d) {
    return this.menu.imageOf(d);
  }
  async toggle(d) {
    try {
      await this.menu.setAvailable(d.id, !d.available);
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  async remove(d) {
    if (this.confirmDelete() !== d.id) {
      this.confirmDelete.set(d.id);
      setTimeout(() => this.confirmDelete.update((v) => v === d.id ? null : v), 4e3);
      return;
    }
    this.confirmDelete.set(null);
    try {
      await this.menu.deleteDish(d.id);
      this.notify.info(`${d.name} was removed from the menu.`, "Dish deleted");
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  async addCategory() {
    const n = this.newCat().trim();
    if (!n)
      return;
    try {
      await this.menu.addCategory(n);
      this.newCat.set("");
      this.notify.success(`${n} added. Now add dishes to it.`, "Category added");
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  async removeCategory(id, name) {
    try {
      await this.menu.deleteCategory(id);
      this.notify.info(`${name} was removed.`, "Category deleted");
    } catch (e) {
      this.notify.warning(e.message, `${name} could not be removed`);
    }
  }
  static \u0275fac = function MenuAdmin_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuAdmin)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MenuAdmin, selectors: [["app-menu-admin"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 23, vars: 4, consts: [[1, "mx-auto", "w-full", "max-w-5xl", "flex-1", "px-4", "py-6", "sm:px-6", "lg:py-8"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-4"], [1, "text-3xl", "font-extrabold"], [1, "mt-1", "text-muted"], ["type", "button", 1, "inline-flex", "h-12", "items-center", "gap-2", "rounded-2xl", "bg-marigold-400", "px-6", "font-display", "font-extrabold", "text-forest-950", "shadow-[0_6px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", 3, "click"], [1, "fa-solid", "fa-plus", "text-sm"], [1, "mt-5", "flex", "flex-wrap", "gap-3"], [1, "relative", "min-w-0", "flex-1", "basis-60"], [1, "sr-only"], [1, "fa-solid", "fa-magnifying-glass", "pointer-events-none", "absolute", "left-4", "top-1/2", "-translate-y-1/2", "text-muted"], ["type", "search", "placeholder", "Search your dishes", 1, "h-12", "w-full", "rounded-2xl", "border", "border-line", "bg-white", "pl-11", "pr-4", "outline-none", "focus:border-forest-700", 3, "input", "value"], [1, "flex", "min-w-0", "flex-1", "basis-64", "gap-2"], ["type", "text", "maxlength", "30", "placeholder", "New category", "aria-label", "New category name", 1, "h-12", "min-w-0", "flex-1", "rounded-2xl", "border", "border-dashed", "border-line", "bg-white", "px-4", "outline-none", "focus:border-forest-700", 3, "input", "keydown.enter", "value"], ["type", "button", 1, "h-12", "shrink-0", "rounded-2xl", "bg-white", "px-5", "font-bold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], [1, "mt-8"], [3, "closed", "dish"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "min-w-0", "truncate", "font-display", "text-xl", "font-extrabold"], [1, "text-sm", "font-semibold", "text-muted"], ["type", "button", 1, "shrink-0", "text-sm", "font-semibold", "text-chili-600", "hover:underline"], [1, "mt-3", "space-y-2.5"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-line", "bg-white", "p-3", "sm:flex-nowrap", 3, "opacity-70"], [1, "rounded-2xl", "border", "border-dashed", "border-line", "px-4", "py-6", "text-center", "text-sm", "text-muted"], ["type", "button", 1, "shrink-0", "text-sm", "font-semibold", "text-chili-600", "hover:underline", 3, "click"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-line", "bg-white", "p-3", "sm:flex-nowrap"], ["alt", "", "width", "56", "height", "56", "loading", "lazy", 1, "h-14", "w-14", "shrink-0", "rounded-xl", "bg-paper", "object-contain", "p-0.5", 3, "src"], [1, "min-w-0", "flex-1", "basis-40"], [1, "flex", "items-center", "gap-2", "font-bold", "leading-tight"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full"], [1, "truncate"], ["title", "Bestseller", 1, "fa-solid", "fa-star", "text-xs", "text-marigold-500"], [1, "mt-1", "flex", "flex-wrap", "gap-x-3", "gap-y-0.5", "text-sm", "text-muted"], [1, "ml-auto", "flex", "shrink-0", "flex-wrap", "items-center", "justify-end", "gap-1.5"], ["type", "button", "role", "switch", 1, "inline-flex", "h-10", "items-center", "gap-2", "rounded-full", "px-3", "text-xs", "font-bold", "ring-1", "transition", 3, "click"], [1, "h-2", "w-2", "rounded-full"], ["type", "button", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-pen", "text-xs"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "justify-center", "rounded-full", "text-xs", "font-bold", "ring-1", "transition", 3, "click"], [1, "fa-solid", "fa-trash-can", "text-xs"], [1, "font-semibold", "text-ink"]], template: function MenuAdmin_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Menu");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275listener("click", function MenuAdmin_Template_button_click_7_listener() {
        return ctx.editing.set("new");
      });
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275text(9, " Add a dish ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 6)(11, "label", 7)(12, "span", 8);
      \u0275\u0275text(13, "Search dishes");
      \u0275\u0275elementEnd();
      \u0275\u0275element(14, "i", 9);
      \u0275\u0275elementStart(15, "input", 10);
      \u0275\u0275listener("input", function MenuAdmin_Template_input_input_15_listener($event) {
        return ctx.q.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 11)(17, "input", 12);
      \u0275\u0275listener("input", function MenuAdmin_Template_input_input_17_listener($event) {
        return ctx.newCat.set($event.target.value);
      })("keydown.enter", function MenuAdmin_Template_input_keydown_enter_17_listener() {
        return ctx.addCategory();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "button", 13);
      \u0275\u0275listener("click", function MenuAdmin_Template_button_click_18_listener() {
        return ctx.addCategory();
      });
      \u0275\u0275text(19, "Add");
      \u0275\u0275elementEnd()()();
      \u0275\u0275repeaterCreate(20, MenuAdmin_For_21_Template, 11, 5, "section", 14, _forTrack02);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "app-dish-editor", 15);
      \u0275\u0275listener("closed", function MenuAdmin_Template_app_dish_editor_closed_22_listener() {
        return ctx.editing.set(null);
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("", ctx.count(), ` dishes. Changes show on the guests' menu within a few seconds. A dish marked unavailable shows as "Currently unavailable" and cannot be ordered.`);
      \u0275\u0275advance(9);
      \u0275\u0275property("value", ctx.q());
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.newCat());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.sections());
      \u0275\u0275advance(2);
      \u0275\u0275property("dish", ctx.editing());
    }
  }, dependencies: [DishEditor, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuAdmin, [{
    type: Component,
    args: [{ selector: "app-menu-admin", imports: [CurrencyPipe, DishEditor], host: { class: "flex flex-1 flex-col" }, template: `<main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-3xl font-extrabold">Menu</h1>
      <p class="mt-1 text-muted">{{ count() }} dishes. Changes show on the guests' menu within a few seconds. A dish marked unavailable shows as "Currently unavailable" and cannot be ordered.</p>
    </div>
    <button type="button" (click)="editing.set('new')" class="inline-flex h-12 items-center gap-2 rounded-2xl bg-marigold-400 px-6 font-display font-extrabold text-forest-950 shadow-[0_6px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none">
      <i class="fa-solid fa-plus text-sm"></i> Add a dish
    </button>
  </div>

  <div class="mt-5 flex flex-wrap gap-3">
    <label class="relative min-w-0 flex-1 basis-60">
      <span class="sr-only">Search dishes</span>
      <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"></i>
      <input type="search" [value]="q()" (input)="q.set($any($event.target).value)" placeholder="Search your dishes" class="h-12 w-full rounded-2xl border border-line bg-white pl-11 pr-4 outline-none focus:border-forest-700" />
    </label>
    <div class="flex min-w-0 flex-1 basis-64 gap-2">
      <input type="text" [value]="newCat()" (input)="newCat.set($any($event.target).value)" (keydown.enter)="addCategory()" maxlength="30" placeholder="New category" aria-label="New category name" class="h-12 min-w-0 flex-1 rounded-2xl border border-dashed border-line bg-white px-4 outline-none focus:border-forest-700" />
      <button type="button" (click)="addCategory()" class="h-12 shrink-0 rounded-2xl bg-white px-5 font-bold ring-1 ring-line hover:bg-paper">Add</button>
    </div>
  </div>

  @for (s of sections(); track s.id) {
    <section class="mt-8" [attr.aria-label]="s.name">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="min-w-0 truncate font-display text-xl font-extrabold">{{ s.name }} <span class="text-sm font-semibold text-muted">{{ s.dishes.length }}</span></h2>
        @if (s.dishes.length === 0) {
          <button type="button" (click)="removeCategory(s.id, s.name)" class="shrink-0 text-sm font-semibold text-chili-600 hover:underline">Delete empty category</button>
        }
      </div>
      <ul class="mt-3 space-y-2.5">
        @for (d of s.dishes; track d.id) {
          <li class="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-3 sm:flex-nowrap" [class.opacity-70]="!d.available">
            <img [src]="img(d)" alt="" width="56" height="56" loading="lazy" class="h-14 w-14 shrink-0 rounded-xl bg-paper object-contain p-0.5" />
            <div class="min-w-0 flex-1 basis-40">
              <p class="flex items-center gap-2 font-bold leading-tight">
                <span class="h-2.5 w-2.5 shrink-0 rounded-full" [class]="d.veg ? 'bg-leaf' : 'bg-red-700'"></span>
                <span class="truncate">{{ d.name }}</span>
                @if (d.bestseller) { <i class="fa-solid fa-star text-xs text-marigold-500" title="Bestseller"></i> }
              </p>
              <p class="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-sm text-muted">
                @for (p of d.portions; track p.id) { <span><b class="font-semibold text-ink">{{ p.label }}</b> {{ p.price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span> }
              </p>
            </div>
            <div class="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-1.5">
              <button type="button" role="switch" [attr.aria-checked]="d.available" (click)="toggle(d)" class="inline-flex h-10 items-center gap-2 rounded-full px-3 text-xs font-bold ring-1 transition" [class]="d.available ? 'bg-leaf/10 text-leaf ring-leaf/30' : 'bg-paper text-muted ring-line'" [attr.aria-label]="(d.available ? 'Mark sold out: ' : 'Mark available: ') + d.name">
                <span class="h-2 w-2 rounded-full" [class]="d.available ? 'bg-leaf' : 'bg-muted/50'"></span>{{ d.available ? 'Available' : 'Currently unavailable' }}
              </button>
              <button type="button" (click)="editing.set(d)" class="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line hover:bg-paper" [attr.aria-label]="'Edit ' + d.name"><i class="fa-solid fa-pen text-xs"></i></button>
              <button type="button" (click)="remove(d)" class="inline-flex h-10 items-center justify-center rounded-full text-xs font-bold ring-1 transition" [class]="confirmDelete() === d.id ? 'bg-chili-500 px-3 text-white ring-chili-500' : 'w-10 text-muted ring-line hover:bg-chili-500/10 hover:text-chili-600'" [attr.aria-label]="(confirmDelete() === d.id ? 'Confirm delete ' : 'Delete ') + d.name">
                @if (confirmDelete() === d.id) { Delete? } @else { <i class="fa-solid fa-trash-can text-xs"></i> }
              </button>
            </div>
          </li>
        }
        @if (s.dishes.length === 0) { <li class="rounded-2xl border border-dashed border-line px-4 py-6 text-center text-sm text-muted">No dishes here yet.</li> }
      </ul>
    </section>
  }
</main>

<app-dish-editor [dish]="editing()" (closed)="editing.set(null)" />
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MenuAdmin, { className: "MenuAdmin", filePath: "src/app/features/staff/admin/menu-admin/menu-admin.ts", lineNumber: 14 });
})();
export {
  MenuAdmin
};
//# sourceMappingURL=chunk-2WUKO64E.js.map
