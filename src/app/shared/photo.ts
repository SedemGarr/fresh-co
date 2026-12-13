import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/** A photo that fills its host and drifts gently on scroll. Size the host with classes. */
@Component({
  selector: 'app-photo',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block overflow-clip' },
  template: `
    <img
      [ngSrc]="name()"
      fill
      [priority]="priority()"
      [sizes]="sizes()"
      [alt]="alt()"
      [style.object-position]="focus()"
      class="photo-drift object-cover"
    />
  `,
})
export class Photo {
  /** File name in /public/images, without the width or extension. */
  readonly name = input.required<string>();
  readonly alt = input.required<string>();
  readonly sizes = input('(min-width: 64rem) 50vw, 100vw');
  /** Which part to keep when the frame crops the photo, as a CSS object-position. */
  readonly focus = input('center');
  readonly priority = input(false, { transform: booleanAttribute });
}
