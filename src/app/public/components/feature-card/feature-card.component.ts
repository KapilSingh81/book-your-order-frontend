import { Component, input } from '@angular/core';

@Component({
  selector: 'app-feature-card',
  template: `
    <article class="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
      <div class="flex items-start justify-between gap-3">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest-900 text-lg text-marigold-400">
          <i class="fa-solid" [class]="icon()" aria-hidden="true"></i>
        </span>
        @if (badge()) {
          <span class="rounded-full bg-marigold-300/40 px-3 py-1 text-[11px] font-extrabold text-forest-950">
            {{ badge() }}
          </span>
        }
      </div>
      <h3 class="mt-4 font-display text-xl font-extrabold text-ink">{{ title() }}</h3>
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
