import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OFFICERS, VALUES } from '../../content/company';
import { Photo } from '../../shared/photo';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Photo, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
})
export class About {
  protected readonly values = VALUES;
  protected readonly officers = OFFICERS;
}
