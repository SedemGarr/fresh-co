import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Chilled van. Decorative. Add the cab-gold class where a teal cab would blend in. */
@Component({
  selector: 'app-delivery-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 640 330" class="block w-full" focusable="false">
      <ellipse cx="310" cy="304" rx="290" ry="12" fill="#0f3a49" opacity=".3" />
      <path d="M30 44q0-18 18-18h362q18 0 18 18v232H30z" fill="#fff" />
      <path d="M30 236h398v40H30z" fill="#d7e3e0" />
      <path d="M428 96h86q16 0 25 13l50 72q11 15 11 33v62H428z" class="fill-(--cab,#1d566a)" />
      <path d="M428 236h172v40H428z" class="fill-(--cab-shade,#0f3a49)" />
      <path d="M452 118h58q10 0 16 9l38 57H452z" fill="#cfe4e6" />
      <path d="M452 118h34l-34 48z" fill="#fff" opacity=".7" />
      <path d="M456 204h24" stroke="#fff" stroke-width="6" stroke-linecap="round" />
      <rect x="584" y="208" width="16" height="20" rx="4" fill="#f8e7bd" />
      <rect x="436" y="48" width="56" height="40" rx="7" fill="#d7e3e0" />
      <path d="M446 60h36M446 70h36M446 79h36" stroke="#1d566a" stroke-width="3" />
      <circle cx="112" cy="130" r="50" fill="#1d566a" />
      <circle cx="112" cy="130" r="43" fill="none" stroke="#e4b866" stroke-width="3" />
      <rect x="94" y="106" width="35" height="46" rx="8" fill="#fff" />
      <rect x="103" y="98" width="17" height="8" fill="#e4b866" />
      <ellipse cx="111.500" cy="130" rx="11" ry="9.500" fill="#e4b866" />
      <text x="180" y="140" font-size="46" font-weight="900" fill="#1d566a">FreshCo</text>
      <text x="182" y="170" font-size="21" font-weight="700" fill="#1d566a">Keep chilled</text>
      @for (x of [120, 504]; track x) {
        <circle [attr.cx]="x" cy="274" r="36" fill="#0b2a35" />
        <g class="wheel origin-center [transform-box:fill-box]">
          <circle [attr.cx]="x" cy="274" r="19" fill="#d7e3e0" />
          <path
            [attr.d]="'M' + (x - 19) + ' 274h38M' + x + ' 255v38'"
            stroke="#0b2a35"
            stroke-width="5"
          />
          <circle [attr.cx]="x" cy="274" r="7" fill="#0b2a35" />
        </g>
      }
    </svg>
  `,
})
export class DeliveryArt {}
