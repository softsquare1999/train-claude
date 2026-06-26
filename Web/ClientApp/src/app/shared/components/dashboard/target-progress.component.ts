import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TargetItem } from './dashboard.models';

/** KPI-vs-target progress — value against a goal with a progress bar. */
@Component({
  selector: 'app-target-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="space-y-4">
        @for (it of items; track it.label) {
          <div>
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium text-on-surface">{{ it.label }}</span>
              <span class="text-on-surface-variant">
                <span class="font-bold text-on-surface">{{ it.value | number }}</span> / {{ it.target | number }} {{ it.unit }}
              </span>
            </div>
            <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-container-high">
              <div class="h-full rounded-full transition-all duration-500" [style.width.%]="pct(it)" [style.background]="it.color"></div>
            </div>
            <p class="mt-1 text-right text-xs font-semibold" [style.color]="it.color">{{ pct(it) }}% ของเป้าหมาย</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class TargetProgressComponent {
  @Input() title = '';
  @Input() items: TargetItem[] = [];

  pct(it: TargetItem): number {
    if (!it.target) return 0;
    return Math.min(100, Math.round((it.value / it.target) * 100));
  }
}
