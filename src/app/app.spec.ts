import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  let harness: RouterTestingHarness;
  const page = () => harness.routeNativeElement!;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  it('renders the header, main region and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    for (const selector of ['header', 'main', 'footer']) {
      expect(element.querySelector(selector)).toBeTruthy();
    }
  });

  it.each([
    ['/', 'Freshness worth trusting'],
    ['/products', 'Three ways to enjoy yoghurt'],
    ['/about', 'A Tema dairy'],
    ['/trade', 'Stock FreshCo in your business'],
    ['/nope', 'We can’t find that page'],
  ])('shows one h1 at %s', async (url, heading) => {
    await harness.navigateByUrl(url);
    const headings = page().querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent.replace(/\s+/g, ' ')).toContain(heading);
  });

  it('ticks the product named in the query string', async () => {
    await harness.navigateByUrl('/trade?product=family');
    await harness.fixture.whenStable();
    const ticked = [...page().querySelectorAll<HTMLInputElement>('input[type=checkbox]')].map(
      (box) => box.checked,
    );
    expect(ticked).toEqual([false, true, false]);
  });

  it('reports every missing field when an empty enquiry is submitted', async () => {
    await harness.navigateByUrl('/trade');
    page().querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await harness.fixture.whenStable();
    expect(page().querySelectorAll('[aria-invalid=true]').length).toBe(5);
  });
});
