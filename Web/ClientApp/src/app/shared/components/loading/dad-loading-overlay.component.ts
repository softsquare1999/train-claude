import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LoadingService } from '../../../core/loading/loading.service';
import { DadLoadingComponent } from './dad-loading.component';

@Component({
  selector: 'app-dad-loading-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DadLoadingComponent],
  styles: [`
    :host { display: contents; }

    .dad-loading-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: grid;
      place-items: center;
      background:
        radial-gradient(circle at 50% 45%, rgba(36, 102, 180, 0.07), transparent 38%),
        radial-gradient(circle at 20% 18%, rgba(0, 56, 120, 0.04), transparent 28%),
        radial-gradient(circle at 82% 78%, rgba(36, 102, 180, 0.05), transparent 32%),
        rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(2px);
      transition: opacity 0.5s ease, visibility 0.2s ease;
    }
  `],
  template: `
    @if (loading.visible()) {
      <div class="dad-loading-overlay">
        <app-dad-loading />
      </div>
    }
  `,
})
export class DadLoadingOverlayComponent {
  readonly loading = inject(LoadingService);
}
