import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Flavour, ProductId } from '../content/company';

const FLAVOUR_COLOURS: Record<Flavour, { band: string; text: string }> = {
  strawberry: { band: '#cf3a55', text: '#ffffff' },
  vanilla: { band: '#f3d48a', text: '#0f3a49' },
  plain: { band: '#1d566a', text: '#ffffff' },
};

/** Pack illustration. Decorative: the surrounding text must name the product. */
@Component({
  selector: 'app-product-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', 'aria-hidden': 'true' },
  templateUrl: './product-art.html',
})
export class ProductArt {
  readonly product = input.required<ProductId>();
  readonly flavour = input<Flavour>('plain');

  protected readonly colours = computed(() => FLAVOUR_COLOURS[this.flavour()]);
}
