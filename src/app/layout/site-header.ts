import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BrandMark } from '../shared/brand-mark';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, BrandMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The host is display: contents so the header can stick to the whole page.
  host: { class: 'contents' },
  template: `
    <header
      class="site-header band sticky top-0 z-20 flex h-18 items-center justify-between gap-2 bg-white/90 backdrop-blur-md"
    >
      <a routerLink="/" class="group flex min-h-12 items-center gap-3 text-2xl font-black">
        <app-brand-mark
          class="size-11 transition-transform duration-500 ease-settle group-hover:-rotate-12 motion-reduce:transition-none"
        />
        <span class="max-[30rem]:sr-only">FreshCo Dairy</span>
      </a>
      <div class="flex items-center gap-5">
        <nav aria-label="Main">
          <ul class="flex">
            @for (link of links; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive
                  #active="routerLinkActive"
                  ariaCurrentWhenActive="page"
                  class="group relative flex min-h-11 items-center px-2 font-bold whitespace-nowrap sm:px-3"
                >
                  {{ link.label }}
                  @if (active.isActive) {
                    <span
                      class="nav-indicator absolute inset-x-2 sm:inset-x-3 bottom-1 h-1 rounded-full bg-gold"
                    ></span>
                  } @else {
                    <span
                      class="absolute inset-x-2 sm:inset-x-3 bottom-1 h-1 origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 ease-settle group-hover:scale-x-100 motion-reduce:transition-none"
                    ></span>
                  }
                </a>
              </li>
            }
          </ul>
        </nav>
        <a routerLink="/trade" fragment="enquiry" class="btn-solid max-md:hidden"
          >Make an enquiry</a
        >
      </div>
    </header>
  `,
})
export class SiteHeader {
  protected readonly links = [
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About us' },
    { path: '/trade', label: 'Trade' },
  ];
}
