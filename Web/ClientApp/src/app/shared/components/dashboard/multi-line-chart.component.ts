import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { ChartSeries } from './dashboard.models';

/**
 * Multi-line chart — compare two or more series over time (e.g. year vs year).
 */
@Component({
  selector: 'app-multi-line-chart',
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
      <div class="h-72">
        <p-chart type="line" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class MultiLineChartComponent {
  @Input() title = '';
  @Input() unitLabel = '';
  @Input() badge = '';
  @Input() labels: string[] = [];
  @Input() series: ChartSeries[] = [];

  get data(): unknown {
    return {
      labels: this.labels,
      datasets: this.series.map(s => ({
        label: s.label,
        data: s.data,
        borderColor: s.color,
        backgroundColor: s.color,
        borderWidth: 3,
        tension: 0.4,
        fill: false,
        pointRadius: 3,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: s.color,
        pointBorderWidth: 2,
      })),
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { usePointStyle: true, boxWidth: 8, font: { family: 'Sarabun', size: 12 }, color: '#64727c' },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Sarabun', size: 11 }, color: '#64727c' } },
        y: { beginAtZero: true, grid: { color: '#eef0f4' }, ticks: { font: { family: 'Sarabun', size: 11 }, color: '#9aa3af' } },
      },
    };
  }
}
