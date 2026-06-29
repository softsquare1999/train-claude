import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

/**
 * Area / line chart — a single metric over time with a soft fill.
 */
@Component({
  selector: 'app-area-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      <div class="mb-3 flex items-center justify-between">
        <h3 class="text-base font-bold text-on-surface">{{ title }} <span class="text-xs font-normal text-on-surface-variant">{{ unitLabel }}</span></h3>
        @if (badge) {
          <span class="rounded-md bg-surface-container-low px-2 py-1 text-xs font-semibold text-on-surface-variant">{{ badge }}</span>
        }
      </div>
      <div class="h-64">
        <p-chart type="line" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class AreaChartComponent {
  @Input() title = '';
  @Input() unitLabel = '';
  @Input() badge = '';
  @Input() seriesLabel = '';
  @Input() labels: string[] = [];
  @Input() values: number[] = [];
  @Input() color = '#1F3F8F';
  @Input() fillColor = 'rgba(31, 63, 143, 0.12)';

  get data(): unknown {
    return {
      labels: this.labels,
      datasets: [
        {
          label: this.seriesLabel,
          data: this.values,
          borderColor: this.color,
          backgroundColor: this.fillColor,
          borderWidth: 3,
          tension: 0.4,
          fill: true,
          pointRadius: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: this.color,
          pointBorderWidth: 2,
        },
      ],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Sarabun', size: 11 }, color: '#64727c' } },
        y: {
          beginAtZero: true,
          grid: { color: '#eef0f4' },
          ticks: { font: { family: 'Sarabun', size: 11 }, color: '#9aa3af' },
        },
      },
    };
  }
}
