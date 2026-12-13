import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTO_CREDITS } from '../content/company';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer
      class="on-dark band mt-3 grid gap-10 rounded-t-[2rem] bg-brand-deep py-16 text-white md:grid-cols-[1.2fr_1fr_1.6fr]"
    >
      <div>
        <p class="text-2xl font-black">FreshCo Dairy</p>
        <p class="mt-2">Plant and head office: Tema, Greater Accra</p>
        <p>Sales support: Accra</p>
      </div>
      <nav aria-label="Footer">
        <ul>
          <li>
            <a routerLink="/products" class="inline-block py-1.5 hover:underline">Products</a>
          </li>
          <li><a routerLink="/about" class="inline-block py-1.5 hover:underline">About us</a></li>
          <li>
            <a routerLink="/trade" class="inline-block py-1.5 hover:underline">Trade</a>
          </li>
        </ul>
      </nav>
      <div class="space-y-4 text-[0.9375rem]">
        <p>
          FreshCo Dairy Products Ltd. is a fictional company created for teaching on University of
          Ghana course CSIT603. No incorporation, licence, regulatory approval or customer
          relationship is implied.
        </p>
        <p>
          Stock photos from Unsplash, by
          @for (credit of credits; track credit.url; let last = $last) {
            <a [href]="credit.url" class="underline underline-offset-2">{{ credit.name }}</a>{{
              last ? '.' : ', '
            }}
          }
        </p>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly credits = PHOTO_CREDITS;
}
