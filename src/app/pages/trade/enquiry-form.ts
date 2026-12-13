import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CUSTOMER_TYPES, PRODUCTS, REGIONS } from '../../content/company';

type RequiredField = 'business' | 'name' | 'email' | 'type' | 'region';

const REQUIRED_MESSAGES: Record<RequiredField, string> = {
  business: 'Enter your business name.',
  name: 'Enter your name.',
  email: 'Enter your email address.',
  type: 'Choose your type of business.',
  region: 'Choose your region.',
};

/** Sample form: it validates input but has no backend, and says so when submitted. */
@Component({
  selector: 'app-enquiry-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enquiry-form.html',
})
export class EnquiryForm {
  /** Product id to tick in advance. Unknown ids are ignored. */
  readonly product = input<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly products = PRODUCTS;
  protected readonly customerTypes = [...CUSTOMER_TYPES, 'Something else'];
  protected readonly regions = [...REGIONS, 'Somewhere else'];

  protected readonly attempted = signal(false);
  protected readonly completed = signal(false);

  protected readonly form = this.fb.group({
    business: ['', [Validators.required, Validators.pattern(/\S/)]],
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    type: ['', Validators.required],
    region: ['', Validators.required],
    products: this.fb.group({ drink: false, family: false, cup: false }),
    message: '',
  });

  constructor() {
    effect(() => {
      const match = PRODUCTS.find(({ id }) => id === this.product());
      if (match) {
        this.form.controls.products.controls[match.id].setValue(true);
      }
    });
  }

  protected error(field: RequiredField): string | null {
    const control = this.form.controls[field];
    if (!this.attempted() || control.valid) {
      return null;
    }
    return control.hasError('email')
      ? 'Enter an email address like name@example.com.'
      : REQUIRED_MESSAGES[field];
  }

  protected submit(): void {
    this.attempted.set(true);
    if (this.form.valid) {
      this.completed.set(true);
      this.focusAfterRender('[data-result]');
    } else {
      this.focusAfterRender('[aria-invalid="true"]');
    }
  }

  protected startAgain(): void {
    this.form.reset();
    this.attempted.set(false);
    this.completed.set(false);
    this.focusAfterRender('#business');
  }

  private focusAfterRender(selector: string): void {
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(), {
      injector: this.injector,
    });
  }
}
