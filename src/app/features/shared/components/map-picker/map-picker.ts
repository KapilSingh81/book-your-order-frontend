import { Component, computed, inject, input, output, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-map-picker',
  template: `
    <div class="space-y-3 rounded-2xl bg-paper p-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-semibold text-muted">{{ label() }}</span>
        <div class="flex flex-wrap gap-2">
          <button type="button" (click)="useGps()" [disabled]="locating()" class="min-h-9 rounded-xl bg-white px-3 py-1.5 text-xs font-bold ring-1 ring-line hover:bg-forest-900 hover:text-white disabled:opacity-60">
            <i class="fa-solid fa-location-crosshairs mr-1"></i>{{ locating() ? 'Locating...' : 'Use Current Location' }}
          </button>
          @if (hasCoords()) {
            <button type="button" (click)="showMap.set(!showMap())" class="min-h-9 rounded-xl bg-white px-3 py-1.5 text-xs font-bold ring-1 ring-line hover:bg-paper">
              <i class="fa-solid fa-map-location-dot mr-1 text-forest-700"></i>{{ showMap() ? 'Hide Map' : 'Preview Map' }}
            </button>
          }
        </div>
      </div>

      <div class="flex gap-2">
        <input
          type="text"
          [value]="query()"
          (input)="query.set($any($event.target).value)"
          (keydown.enter)="findAddress($event)"
          placeholder="Search hotel address or area on map..."
          class="h-10 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-xs outline-none focus:border-forest-700"
        />
        <button type="button" (click)="findAddress()" [disabled]="searching()" class="h-10 shrink-0 whitespace-nowrap rounded-xl bg-forest-900 px-3.5 text-xs font-bold text-white hover:bg-forest-800 disabled:opacity-60">
          {{ searching() ? 'Finding...' : 'Find Pin' }}
        </button>
      </div>

      @if (searchError()) {
        <p class="text-xs font-semibold text-chili-600">{{ searchError() }}</p>
      }

      <div class="grid grid-cols-2 gap-2">
        <label class="block min-w-0">
          <span class="text-[11px] font-semibold text-muted">Latitude</span>
          <input type="text" placeholder="e.g. 26.912434" [value]="lat()" (change)="onManual($any($event.target).value, lng())" class="mt-0.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs tabular-nums outline-none focus:border-forest-700" />
        </label>
        <label class="block min-w-0">
          <span class="text-[11px] font-semibold text-muted">Longitude</span>
          <input type="text" placeholder="e.g. 75.787271" [value]="lng()" (change)="onManual(lat(), $any($event.target).value)" class="mt-0.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs tabular-nums outline-none focus:border-forest-700" />
        </label>
      </div>

      @if (showMap() && mapUrl(); as url) {
        <div class="overflow-hidden rounded-xl border border-line bg-white">
          <iframe [src]="url" class="h-52 w-full border-0" loading="lazy" title="Hotel map preview"></iframe>
          <div class="flex items-center justify-between px-3 py-1.5 text-[11px] text-muted">
            <span>Pinned at {{ lat() }}, {{ lng() }}</span>
            <a [href]="'https://www.openstreetmap.org/?mlat=' + lat() + '&mlon=' + lng() + '#map=17/' + lat() + '/' + lng()" target="_blank" rel="noopener" class="font-bold text-forest-800 hover:underline">Open full map &rarr;</a>
          </div>
        </div>
      }
    </div>
  `,
})
export class MapPicker {
  private readonly sanitizer = inject(DomSanitizer);

  readonly label = input('Location coordinates (map search, GPS, or manual)');
  readonly lat = input<string>('');
  readonly lng = input<string>('');
  readonly changed = output<{ lat: string; lng: string }>();

  readonly query = signal('');
  readonly locating = signal(false);
  readonly searching = signal(false);
  readonly searchError = signal('');
  readonly showMap = signal(false);

  readonly hasCoords = computed(() => {
    const la = Number(this.lat()), lo = Number(this.lng());
    return this.lat().trim() !== '' && this.lng().trim() !== '' && Number.isFinite(la) && Number.isFinite(lo);
  });

  readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    if (!this.hasCoords()) return null;
    const la = Number(this.lat()), lo = Number(this.lng());
    const d = 0.005;
    const bbox = `${(lo - d).toFixed(6)},${(la - d).toFixed(6)},${(lo + d).toFixed(6)},${(la + d).toFixed(6)}`;
    const raw = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${la.toFixed(6)},${lo.toFixed(6)}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(raw);
  });

  onManual(lat: string, lng: string): void {
    this.changed.emit({ lat: lat.trim(), lng: lng.trim() });
  }

  useGps(): void {
    if (!('geolocation' in navigator)) {
      this.searchError.set('Browser geolocation unavailable. Search address or enter coordinates manually.');
      return;
    }
    this.locating.set(true);
    this.searchError.set('');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        this.locating.set(false);
        this.showMap.set(true);
        this.changed.emit({ lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) });
      },
      () => {
        this.locating.set(false);
        this.searchError.set('Location permission blocked. Search address or enter coordinates manually.');
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  }

  async findAddress(e?: Event): Promise<void> {
    e?.preventDefault();
    const q = this.query().trim();
    if (!q || this.searching()) return;
    this.searching.set(true);
    this.searchError.set('');
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Map lookup unavailable');
      const rows = (await res.json()) as { lat: string; lon: string }[];
      if (!rows.length) {
        this.searchError.set('No location found for that search. Try city + landmark or enter coordinates.');
        return;
      }
      this.showMap.set(true);
      this.changed.emit({ lat: Number(rows[0].lat).toFixed(6), lng: Number(rows[0].lon).toFixed(6) });
    } catch {
      this.searchError.set('Could not reach map search. Use GPS or enter coordinates manually.');
    } finally {
      this.searching.set(false);
    }
  }
}
