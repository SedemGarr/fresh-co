import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BrandMark } from '../shared/brand-mark';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, BrandMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="band flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-gold py-3">
      <a
        routerLink="/"
        class="flex min-h-12 items-center gap-3 text-2xl font-black text-brand-deep"
      >
        <app-brand-mark class="size-11" />
        FreshCo Dairy
      </a>
      <nav aria-label="Main">
        <ul class="-mx-3 flex">
          @for (link of links; track link.path) {
            <li>
              <a
                [routerLink]="link.path"
                routerLinkActive="underline"
                ariaCurrentWhenActive="page"
                class="flex min-h-11 items-center px-3 font-bold decoration-2 underline-offset-8 hover:underline"
                >{{ link.label }}</a
              >
            </li>
          }
        </ul>
      </nav>
    </header>
  `,
})
export class SiteHeader {
  protected readonly links = [
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About us' },
    { path: '/trade', label: 'Trade orders' },
  ];
}
