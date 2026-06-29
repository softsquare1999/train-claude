import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

/**
 * Compact stat card with an inline sparkline (mini line chart, no axes).
 */
@Component({
  selector: 'app-sparkline-stat',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg bg-white p-5 shadow-level-1 h-full">
      <div class="flex items-center justify-between">
        <p class="text-sm text-on-surface-variant">{{ label }}</p>
        @if (delta) {
          <span class="inline-flex items-center gap-1 text-xs font-bold" [class]="up ? 'text-success' : 'text-error'">
            <i [class]="up ? 'pi pi-arrow-up-right' : 'pi pi-arrow-down-right'"></i>{{ delta }}
          </span>
        }
      </div>
      <p class="mt-1 text-2xl font-extrabold text-on-surface">{{ value }} <span class="text-sm font-semibold text-on-surface-variant">{{ unit }}</span></p>
      <div class="mt-2 h-12">
        <p-chart type="line" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class SparklineStatComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() unit = '';
  @Input() delta = '';
  @Input() up = true;
  @Input() spark: number[] = [];
  @Input() color = '#1F3F8F';
  @Input() fillColor = 'rgba(31, 63, 143, 0.10)';

  get data(): unknown {
    return {
      labels: this.spark.map((_, i) => i),
      datasets: [
        {
          data: this.spark,
          borderColor: this.color,
          backgroundColor: this.fillColor,
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 0,
        },
      ],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      elements: { line: { borderCapStyle: 'round' } },
    };
  }
}
