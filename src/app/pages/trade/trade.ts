import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTOMER_TYPES, REGIONS } from '../../content/company';
import { DeliveryArt } from '../../shared/delivery-art';
import { Photo } from '../../shared/photo';
import { Reveal } from '../../shared/reveal';
import { EnquiryForm } from './enquiry-form';
import { OrderJourney } from './order-journey';

@Component({
  selector: 'app-trade',
  imports: [RouterLink, DeliveryArt, Photo, Reveal, OrderJourney, EnquiryForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trade.html',
})
export class Trade {
  /** Bound from the `?product=` query parameter. */
  readonly product = input<string>();

  protected readonly customerTypes = CUSTOMER_TYPES;
  protected readonly regions = REGIONS;
}
