import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FLAVOURS, Flavour } from '../../content/company';
import { FlavourBits } from '../../shared/flavour-bits';
import { Photo } from '../../shared/photo';
import { ProductArt } from '../../shared/product-art';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-products',
  imports: [RouterLink, ProductArt, FlavourBits, Photo, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products.html',
})
export class Products {
  protected readonly flavours = FLAVOURS;
  protected readonly flavour = signal<Flavour>('strawberry');
}
