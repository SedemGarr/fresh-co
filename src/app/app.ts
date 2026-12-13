import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#main"
      (click)="skipToMain($event)"
      class="btn-solid fixed top-2 left-2 z-30 -translate-y-20 focus:translate-y-0"
      >Skip to content</a
    >
    <app-site-header />
    <main #main id="main" tabindex="-1" class="outline-none">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Keep section links clear of the sticky header.
    inject(ViewportScroller).setOffset([0, 72]);

    // Move focus to the new page so keyboard and screen-reader users land on it.
    // The first navigation is the page load itself, where focus should stay put.
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd && event.id > 1),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.focusMain());
  }

  // <base href="/"> would turn a plain "#main" link into a trip to the home page.
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.focusMain();
    this.main().nativeElement.scrollIntoView();
  }

  private focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
