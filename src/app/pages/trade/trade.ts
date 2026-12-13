import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTOMER_TYPES, ORDER_STEPS, REGIONS } from '../../content/company';
import { DeliveryArt } from '../../shared/delivery-art';
import { EnquiryForm } from './enquiry-form';

@Component({
  selector: 'app-trade',
  imports: [NgOptimizedImage, RouterLink, DeliveryArt, EnquiryForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trade.html',
})
export class Trade {
  /** Bound from the `?product=` query parameter. */
  readonly product = input<string>();

  protected readonly customerTypes = CUSTOMER_TYPES;
  protected readonly regions = REGIONS;
  protected readonly steps = ORDER_STEPS;
}
