import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTOMER_TYPES, PRODUCTS } from '../../content/company';
import { DeliveryArt } from '../../shared/delivery-art';
import { ProductArt } from '../../shared/product-art';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink, ProductArt, DeliveryArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  protected readonly products = PRODUCTS;
  protected readonly customerTypes = CUSTOMER_TYPES;
}
