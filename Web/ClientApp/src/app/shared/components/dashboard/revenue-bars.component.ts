import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface RevenueBar {
  label: string;
  amount: string;
  pct: number;
  /** Tailwind bg-* class for the bar fill */
  color: string;
}

/**
 * Horizontal progress bars — revenue (or any metric) broken down by category.
 */
@Component({
  selector: 'app-revenue-bars',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="space-y-4">
        @for (r of bars; track r.label) {
          <div>
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium text-on-surface">{{ r.label }}</span>
              <span class="font-bold text-on-surface">{{ r.amount }} {{ unit }} <span class="font-medium text-on-surface-variant">({{ r.pct }}%)</span></span>
            </div>
            <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-container-high">
              <div class="h-full rounded-full transition-all duration-500" [class]="r.color" [style.width.%]="r.pct"></div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class RevenueBarsComponent {
  @Input() title = '';
  @Input() unit = '฿';
  @Input() bars: RevenueBar[] = [];
}
