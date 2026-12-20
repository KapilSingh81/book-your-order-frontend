import { Component, input } from '@angular/core';

@Component({
  selector: 'app-feature-card',
  template: `
    <article class="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-forest-900/20 hover:shadow-xl hover:shadow-forest-900/10">
      <span class="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-forest-900 to-marigold-400 transition duration-500 group-hover:scale-x-100" aria-hidden="true"></span>
      <div class="flex items-start justify-between gap-3">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-forest-800 to-forest-950 text-lg text-marigold-400 shadow-lg shadow-forest-900/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <i class="fa-solid" [class]="icon()" aria-hidden="true"></i>
        </span>
        @if (badge()) {
          <span class="rounded-full bg-marigold-300/40 px-3 py-1 text-[11px] font-extrabold text-forest-950">
            {{ badge() }}
          </span>
        }
      </div>
      <h3 class="mt-5 font-display text-xl font-extrabold text-ink">{{ title() }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-muted">{{ description() }}</p>
      @if (points().length) {
        <ul class="mt-4 space-y-2 border-t border-line pt-4 text-xs font-semibold text-ink/85">
          @for (pt of points(); track pt) {
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-check mt-0.5 text-leaf" aria-hidden="true"></i>
              <span>{{ pt }}</span>
            </li>
          }
        </ul>
      }
    </article>
  `,
})
export class FeatureCardComponent {
  readonly icon = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly badge = input<string>('');
  readonly points = input<string[]>([]);
}
