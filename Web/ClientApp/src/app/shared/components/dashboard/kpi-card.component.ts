import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Dashboard KPI card — icon chip, trend delta, label, value/unit and a colored accent bar.
 */
@Component({
  selector: 'app-kpi-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="relative overflow-hidden rounded-xl bg-white p-5 shadow-level-2 h-full border border-outline-variant/30">
      <div class="flex items-start justify-between">
        <span class="flex h-11 w-11 items-center justify-center rounded-lg text-lg" [class]="iconClass">
          <i [class]="icon"></i>
        </span>
        @if (delta) {
          <span class="inline-flex items-center gap-1 text-xs font-bold" [class]="up ? 'text-success' : 'text-error'">
            <i [class]="up ? 'pi pi-arrow-up-right' : 'pi pi-arrow-down-right'"></i>{{ delta }}
          </span>
        }
      </div>
      <p class="mt-3 text-sm text-on-surface-variant">{{ label }}</p>
      <p class="mt-1 text-2xl font-extrabold text-on-surface">{{ value }} <span class="text-sm font-semibold text-on-surface-variant">{{ unit }}</span></p>
      <span class="absolute inset-x-0 bottom-0 h-1.5" [class]="accent"></span>
    </div>
  `,
})
export class KpiCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() unit = '';
  @Input() delta = '';
  @Input() up = true;
  @Input() icon = 'pi pi-chart-bar';
  @Input() iconClass = 'bg-primary/10 text-primary';
  @Input() accent = 'bg-primary';
}
