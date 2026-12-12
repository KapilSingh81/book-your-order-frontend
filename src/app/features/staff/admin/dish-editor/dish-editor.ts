import { Component, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { Dish, ILLUSTRATIONS, Portion } from '../../../customer/data/menu.data';
import { MenuService } from '../../../customer/services/menu.service';
import { NotificationService } from '../../../shared/services/notification-service/notificaiton';

interface Row { id: string; label: string; price: string }

const PRESETS: { name: string; rows: [string, string][] }[] = [
  { name: 'Half + Full', rows: [['Half', ''], ['Full', '']] },
  { name: 'Regular', rows: [['Regular', '']] },
  { name: 'Small, Medium, Large', rows: [['Small', ''], ['Medium', ''], ['Large', '']] },
  { name: '1 pc + 6 pcs', rows: [['1 pc', ''], ['6 pcs', '']] },
];

let rowSeq = 0;
const rid = () => `p${Date.now().toString(36)}${rowSeq++}`;

/** Add or change one dish: name, sizes with prices, picture, and so on. */
@Component({
  selector: 'app-dish-editor',
  templateUrl: './dish-editor.html',
})
export class DishEditor {
  /** The dish to change, or "new" for a blank form, or null when closed. */
  readonly dish = input<Dish | 'new' | null>(null);
  readonly closed = output<void>();

  private readonly menu = inject(MenuService);
  private readonly notify = inject(NotificationService);

  readonly categories = this.menu.categories;
  readonly presets = PRESETS;
  readonly pictures = ILLUSTRATIONS;
  readonly open = computed(() => this.dish() !== null);

  readonly name = signal('');
  readonly category = signal('');
  readonly veg = signal(true);
  readonly desc = signal('');
  readonly spicy = signal<0 | 1 | 2 | 3>(0);
  readonly minutes = signal('15');
  readonly bestseller = signal(false);
  readonly available = signal(true);
  readonly image = signal('');
  readonly rows = signal<Row[]>([]);
  readonly newCategory = signal('');
  readonly error = signal('');
  readonly showPictures = signal(false);
  readonly catOpen = signal(false);
  readonly selectedCategoryName = computed(() => this.categories().find((c) => c.id === this.category())?.name ?? '');

  private editingId: string | null = null;
  private photo: File | null = null;
  private previewUrl: string | null = null;
  readonly saving = signal(false);
  private keep = { rating: 0, votes: 0 };

  constructor() {
    effect(() => {
      const d = this.dish();
      if (d === null) return;
      untracked(() => {
        this.error.set('');
        this.photo = null;
        this.revokePreview();
        this.showPictures.set(false);
        this.catOpen.set(false);
        this.newCategory.set('');
        if (d === 'new') {
          this.editingId = null;
          this.keep = { rating: 0, votes: 0 };
          this.name.set(''); this.category.set(this.menu.categories()[0]?.id ?? ''); this.veg.set(true); this.desc.set('');
          this.spicy.set(0); this.minutes.set('15'); this.bestseller.set(false); this.available.set(true); this.image.set('');
          this.rows.set([{ id: rid(), label: 'Half', price: '' }, { id: rid(), label: 'Full', price: '' }]);
        } else {
          this.editingId = d.id;
          this.keep = { rating: d.rating, votes: d.votes };
          this.name.set(d.name); this.category.set(d.category); this.veg.set(d.veg); this.desc.set(d.desc);
          this.spicy.set(d.spicy); this.minutes.set(String(d.minutes)); this.bestseller.set(!!d.bestseller); this.available.set(d.available);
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
    effect(() => { document.body.style.overflow = this.open() ? 'hidden' : ''; });
  }

  private revokePreview(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
  }

  picture(): string {
    const i = this.image();
    if (!i) return 'images/dishes/_plate.svg';
    if (i.startsWith('blob:') || i.startsWith('data:') || i.startsWith('/')) return this.menu.imageOf({ image: i } as Dish);
    return `images/dishes/${i}.svg`;
  }
  pictureOf(n: string): string { return `images/dishes/${n}.svg`; }

  applyPreset(i: number): void {
    const old = this.rows();
    this.rows.set(PRESETS[i].rows.map(([label], k) => ({ id: rid(), label, price: old[k]?.price ?? '' })));
  }
  addRow(): void { this.rows.update((r) => [...r, { id: rid(), label: '', price: '' }]); }
  removeRow(id: string): void { this.rows.update((r) => (r.length > 1 ? r.filter((x) => x.id !== id) : r)); }
  setRow(id: string, key: 'label' | 'price', v: string): void {
    const value = key === 'price' ? v.replace(/[^\d.]/g, '').slice(0, 7) : v.slice(0, 24);
    this.rows.update((r) => r.map((x) => (x.id === id ? { ...x, [key]: value } : x)));
  }

  setCategory(v: string): void {
    this.category.set(v);
    this.catOpen.set(false);
  }
  async addCategory(): Promise<void> {
    const n = this.newCategory().trim();
    if (!n) return;
    try {
      const c = await this.menu.addCategory(n);
      this.category.set(c.id);
      this.catOpen.set(false);
      this.newCategory.set('');
    } catch (e) {
      this.error.set((e as Error).message);
    }
  }

  /** Built-in picture ya plain plate chuno (uploaded photo hat jati hai) */
  choosePicture(n: string): void {
    this.photo = null;
    this.revokePreview();
    this.image.set(n);
  }

  private resizeImage(file: File): Promise<File> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const max = 900;
        const k = Math.min(1, max / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * k));
        c.height = Math.max(1, Math.round(img.naturalHeight * k));
        const ctx = c.getContext('2d');
        if (!ctx) { reject(new Error('no canvas')); return; }
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(
          (blob) => {
            if (!blob) { reject(new Error('no blob')); return; }
            resolve(new File([blob], 'dish.jpg', { type: 'image/jpeg' }));
          },
          'image/jpeg',
          0.85,
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('decode failed'));
      };
      img.src = url;
    });
  }

  /** Photo ko chhota karke (max 900px) upload ke liye taiyaar karta hai. Server par 2 MB se badi photo nahi jaati. */
  async upload(e: Event): Promise<void> {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      let prepared: File;
      try {
        prepared = await this.resizeImage(file);
      } catch {
        // Fallback: browser canvas decode na kar sake to <= 2 MB ki image seedhi bhej do
        if (file.type.startsWith('image/') && file.size <= 2 * 1024 * 1024) {
          prepared = file;
        } else {
          throw new Error('decode failed');
        }
      }
      if (prepared.size > 2 * 1024 * 1024) {
        this.error.set('Image must be 2 MB or smaller.');
        return;
      }
      this.revokePreview();
      this.photo = prepared;
      this.previewUrl = URL.createObjectURL(prepared);
      this.image.set(this.previewUrl);
      this.showPictures.set(false);
      this.error.set('');
    } catch {
      this.error.set('That picture could not be read. Try a JPG or PNG photo under 2 MB.');
    }
  }

  async save(): Promise<void> {
    const name = this.name().trim();
    if (!name) { this.error.set('Give the dish a name.'); return; }
    if (!this.category() && this.newCategory().trim()) {
      await this.addCategory();
    }
    if (!this.category()) { this.error.set('Choose or add a category.'); return; }
    const portions: Portion[] = [];
    const seen = new Set<string>();
    for (const r of this.rows()) {
      const price = Number(r.price);
      const label = r.label.trim();
      if (!label || !(price > 0)) { this.error.set('Every size needs a name and a price above zero, e.g. Half 150, Full 300.'); return; }
      if (seen.has(label.toLowerCase())) { this.error.set(`The size "${label}" is added twice.`); return; }
      seen.add(label.toLowerCase());
      portions.push({ id: r.id, label, price: Math.round(price * 100) / 100 });
    }
    const dish: Dish = {
      id: this.editingId ?? 'new',
      name, desc: this.desc().trim(), category: this.category(), veg: this.veg(),
      rating: this.keep.rating, votes: this.keep.votes,
      minutes: Math.max(1, Math.min(120, Math.round(Number(this.minutes()) || 15))),
      spicy: this.spicy(), bestseller: this.bestseller(), available: this.available(), portions, image: this.image(),
    };
    this.saving.set(true);
    try {
      await this.menu.saveDish(dish, this.photo);
      this.notify.success(`${name} is saved. Guests see it right away.`, this.editingId ? 'Dish updated' : 'Dish added');
      this.closed.emit();
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.saving.set(false);
    }
  }
}
