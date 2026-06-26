import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

/**
 * Progress-ring gauge — a single percentage value as a doughnut ring with a center label.
 */
@Component({
  selector: 'app-gauge-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }

      <div class="relative mx-auto h-44 w-44">
        <p-chart type="doughnut" [data]="data" [options]="options" [style]="{ height: '100%', width: '100%' }" />
        <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-3xl font-extrabold" [style.color]="color">{{ value }}%</span>
          @if (label) { <span class="text-xs text-on-surface-variant">{{ label }}</span> }
        </div>
      </div>

      @if (caption) { <p class="mt-4 text-center text-sm text-on-surface-variant">{{ caption }}</p> }
    </div>
  `,
})
export class GaugeChartComponent {
  @Input() title = '';
  @Input() value = 0;
  @Input() label = '';
  @Input() caption = '';
  @Input() color = '#003878';
  @Input() trackColor = '#e8e8ef';

  get data(): unknown {
    const v = Math.max(0, Math.min(100, this.value));
    return {
      datasets: [
        {
          data: [v, 100 - v],
          backgroundColor: [this.color, this.trackColor],
          borderWidth: 0,
        },
      ],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '76%',
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
    };
  }
}
