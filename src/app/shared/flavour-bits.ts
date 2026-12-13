import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Flavour } from '../content/company';

/** Fruit, flowers or drops that pop in around the cup when the flavour changes. Decorative. */
@Component({
  selector: 'app-flavour-bits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'absolute inset-0', 'aria-hidden': 'true' },
  template: `
    @for (flavour of [flavour()]; track flavour) {
      @for (spot of spots; track $index) {
        <div
          class="absolute"
          [style.left.%]="spot.x"
          [style.top.%]="spot.y"
          [style.width.%]="spot.size"
          [style.transform]="'rotate(' + spot.turn + 'deg)'"
        >
          <svg viewBox="0 0 60 60" class="pop block w-full" [style.--i]="$index" focusable="false">
            @switch (flavour) {
              @case ('strawberry') {
                <path d="M30 56C12 46 5 33 8 20c12-7 32-7 44 0 3 13-4 26-22 36z" fill="#cf3a55" />
                <path d="M52 20c3 13-4 26-22 36 10-12 13-24 12-40 4 1 7 2 10 4z" fill="#a8243f" />
                <path d="M12 18l11-13 7 8 7-8 11 13-18 6z" fill="#5d9a7c" />
                <path
                  d="M19 29v5M30 33v5M40 29v5M25 42v4M36 42v4"
                  stroke="#f8e7bd"
                  stroke-width="3"
                  stroke-linecap="round"
                />
              }
              @case ('vanilla') {
                @for (angle of [0, 72, 144, 216, 288]; track angle) {
                  <ellipse
                    cx="30"
                    cy="15"
                    rx="8.500"
                    ry="14"
                    fill="#fff"
                    [attr.transform]="'rotate(' + angle + ' 30 30)'"
                  />
                }
                <circle cx="30" cy="30" r="7" fill="#1d566a" />
              }
              @default {
                <path d="M30 4c13 17 19 25 19 34a19 18 0 0 1-38 0c0-9 6-17 19-34z" fill="#fff" />
                <path d="M30 56a19 18 0 0 0 19-18c0-7-4-14-11-23 3 18 2 30-8 41z" fill="#d7e3e0" />
              }
            }
          </svg>
        </div>
      }
    }
  `,
})
export class FlavourBits {
  readonly flavour = input.required<Flavour>();

  protected readonly spots = [
    { x: 9, y: 16, size: 13, turn: -18 },
    { x: 77, y: 11, size: 15, turn: 16 },
    { x: 5, y: 58, size: 10, turn: 24 },
    { x: 84, y: 53, size: 10, turn: -14 },
    { x: 43, y: 5, size: 8, turn: 6 },
  ];
}
