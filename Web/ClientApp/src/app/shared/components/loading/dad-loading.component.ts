import { Component, ChangeDetectionStrategy, Input } from '@angular/core';

@Component({
  selector: 'app-dad-loading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="dad-loader" role="status" [attr.aria-label]="ariaLabel" aria-live="polite">
      <div class="dad-loader__spin-ring" aria-hidden="true"></div>
      <div class="dad-loader__dash-ring" aria-hidden="true"></div>
      <div class="dad-loader__soft-ring" aria-hidden="true"></div>
      <div class="dad-loader__dots" aria-hidden="true">
        <span class="dad-loader__dot"></span>
        <span class="dad-loader__dot"></span>
        <span class="dad-loader__dot"></span>
      </div>
      <div class="dad-loader__logo-card">
        <img [src]="logoSrc" [alt]="logoAlt" />
      </div>
    </div>
  `,
  styleUrl: './dad-loading.component.scss',
})
export class DadLoadingComponent {
  /** Logo path — uses the same image as the header */
  @Input() logoSrc = 'images/logo.png';
  @Input() logoAlt = 'DAD Logo';
  @Input() ariaLabel = 'กำลังโหลด DAD Rental Portal';
}
