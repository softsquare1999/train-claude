import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

/**
 * Horizontal bar chart — ranking categories by a single value.
 */
@Component({
  selector: 'app-bar-rank-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="h-64">
        <p-chart type="bar" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class BarRankChartComponent {
  @Input() title = '';
  @Input() labels: string[] = [];
  @Input() values: number[] = [];
  @Input() color = '#1F3F8F';

  get data(): unknown {
    return {
      labels: this.labels,
      datasets: [
        {
          data: this.values,
          backgroundColor: this.color,
          borderRadius: 4,
          maxBarThickness: 22,
        },
      ],
    };
  }

  get options(): unknown {
    return {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: '#eef0f4' },
          ticks: { font: { family: 'Sarabun', size: 11 }, color: '#9aa3af' },
        },
        y: { grid: { display: false }, ticks: { font: { family: 'Sarabun', size: 12 }, color: '#424751' } },
      },
    };
  }
}
