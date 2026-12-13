import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The FreshCo roundel. Decorative: always pair it with the company name in text. */
@Component({
  selector: 'app-brand-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 100 100" class="block size-full" focusable="false">
      <circle cx="50" cy="50" r="50" class="fill-brand" />
      <circle cx="50" cy="50" r="43.5" fill="none" stroke-width="2.4" class="stroke-gold" />
      <rect x="32" y="28" width="34" height="42" rx="8" fill="#fff" />
      <rect x="40.5" y="21.5" width="17" height="7" class="fill-gold" />
      <ellipse cx="49" cy="51" rx="13.5" ry="11.7" class="fill-brand" />
      <ellipse cx="49" cy="50.5" rx="11" ry="9.2" class="fill-gold" />
    </svg>
  `,
})
export class BrandMark {}
