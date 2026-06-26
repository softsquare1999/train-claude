import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FunnelStep } from './dashboard.models';

/**
 * Funnel chart — conversion through stages (e.g. request → review → approve → contract).
 * Built with CSS bars whose width is relative to the first (top) step.
 */
@Component({
  selector: 'app-funnel-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="space-y-3">
        @for (s of steps; track s.label; let i = $index) {
          <div>
            <div class="mb-1 flex items-center justify-between text-sm">
              <span class="font-medium text-on-surface">{{ s.label }}</span>
              <span class="font-bold text-on-surface">{{ s.value | number }} <span class="font-medium text-on-surface-variant">({{ pctOfTop(s) }}%)</span></span>
            </div>
            <div class="mx-auto flex h-9 items-center justify-center rounded-md text-xs font-bold text-white transition-all duration-500"
              [style.width.%]="widthOf(s)" [style.background]="s.color">
              {{ s.value | number }}
            </div>
            @if (!isLast(i)) {
              <p class="mt-1 text-center text-[11px] text-on-surface-variant">
                <i class="pi pi-arrow-down text-[10px]"></i> แปลงต่อ {{ stepConversion(i) }}%
              </p>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class FunnelChartComponent {
  @Input() title = '';
  @Input() steps: FunnelStep[] = [];

  private get top(): number {
    return this.steps[0]?.value || 1;
  }

  widthOf(s: FunnelStep): number {
    // Keep a visible minimum so narrow stages stay readable
    return Math.max(22, (s.value / this.top) * 100);
  }

  pctOfTop(s: FunnelStep): number {
    return Math.round((s.value / this.top) * 100);
  }

  /** Conversion from step i to step i+1 */
  stepConversion(i: number): number {
    const cur = this.steps[i]?.value || 0;
    const next = this.steps[i + 1]?.value || 0;
    if (!cur) return 0;
    return Math.round((next / cur) * 100);
  }

  isLast(i: number): boolean {
    return i === this.steps.length - 1;
  }
}
