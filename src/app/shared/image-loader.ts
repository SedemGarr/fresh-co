import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

/** Every photo in /public/images is saved at these widths, as `<name>-<width>.webp`. */
const WIDTHS = [640, 1280, 2000];

export function photoUrl({ src, width = 1280 }: ImageLoaderConfig): string {
  const size = WIDTHS.find((available) => available >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `images/${src}-${size}.webp`;
}

export function providePhotos(): Provider[] {
  return [
    { provide: IMAGE_LOADER, useValue: photoUrl },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: WIDTHS } },
  ];
}
