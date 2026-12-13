import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTOMER_TYPES, PRODUCTS } from '../../content/company';
import { DeliveryArt } from '../../shared/delivery-art';
import { Photo } from '../../shared/photo';
import { ProductArt } from '../../shared/product-art';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductArt, DeliveryArt, Photo, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  protected readonly products = PRODUCTS;
  protected readonly customerTypes = CUSTOMER_TYPES;
}
