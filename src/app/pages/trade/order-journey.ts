import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ORDER_STEPS } from '../../content/company';
import { DeliveryArt } from '../../shared/delivery-art';

/** The order steps as stops on a road. The van drives along it as the visitor scrolls. */
@Component({
  selector: 'app-order-journey',
  imports: [DeliveryArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'journey @container block' },
  template: `
    <div class="relative hidden h-32 lg:block" aria-hidden="true">
      <app-delivery-art class="journey-van cab-gold absolute bottom-0 -left-2 w-44" />
      <div class="absolute inset-x-0 -bottom-2 h-1 rounded-full bg-white/25"></div>
      <div class="journey-road absolute inset-x-0 -bottom-2 h-1 w-5/6 rounded-full bg-gold"></div>
    </div>
    <ol class="lg:grid lg:grid-cols-6">
      @for (step of steps; track step.name; let last = $last) {
        <li class="relative pb-9 pl-11 last:pb-0 lg:pt-9 lg:pr-5 lg:pb-0 lg:pl-0">
          @if (!last) {
            <span
              class="absolute top-3 bottom-[-0.75rem] left-[0.6875rem] w-0.5 bg-white/25 lg:hidden"
            >
              <span class="journey-fill block size-full bg-gold"></span>
            </span>
          }
          <span
            class="journey-stop absolute top-1 left-0 size-6 rounded-full border-4 border-gold bg-gold lg:-top-[0.3rem]"
            [style.--i]="$index"
          ></span>
          <h3 class="text-2xl">{{ step.name }}</h3>
          <p class="mt-1 max-w-sm">{{ step.detail }}</p>
        </li>
      }
    </ol>
  `,
})
export class OrderJourney {
  protected readonly steps = ORDER_STEPS;
}
