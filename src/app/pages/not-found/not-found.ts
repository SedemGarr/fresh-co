import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel bg-gold">
      <div class="band py-24 lg:py-40">
        <h1>We can’t find that page</h1>
        <p class="mt-5 max-w-prose text-xl">The address may have changed or been mistyped.</p>
        <a routerLink="/" class="btn-solid mt-8">Go to the home page</a>
      </div>
    </section>
  `,
})
export class NotFound {}
