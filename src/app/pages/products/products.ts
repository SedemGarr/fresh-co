import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FLAVOURS, Flavour } from '../../content/company';
import { ProductArt } from '../../shared/product-art';

@Component({
  selector: 'app-products',
  imports: [NgOptimizedImage, RouterLink, ProductArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products.html',
})
export class Products {
  protected readonly flavours = FLAVOURS;
  protected readonly flavour = signal<Flavour>('strawberry');
}
