import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { TooltipItem } from 'chart.js';

/**
 * Monthly trend — combined bar (counts) + line (utilization %) chart via PrimeNG/Chart.js.
 * Two y-axes: left for the bars, right (0–100%) for the line.
 */
@Component({
  selector: 'app-trend-chart',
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
        <p-chart type="bar" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class TrendChartComponent {
  @Input() title = 'แนวโน้มการจองรายเดือน';
  @Input() unitLabel = '(รายการ)';
  @Input() badge = '';
  @Input() labels: string[] = [];
  @Input() bars: number[] = [];
  @Input() line: number[] = [];
  @Input() barLabel = 'จำนวนรายการใบจองใหม่';
  @Input() lineLabel = 'อัตราการใช้พื้นที่จริง (%)';
  /** Bar color / line color */
  @Input() barColor = '#003878';
  @Input() lineColor = '#e5b800';

  get data(): unknown {
    return {
      labels: this.labels,
      datasets: [
        {
          type: 'bar',
          label: this.barLabel,
          data: this.bars,
          backgroundColor: this.barColor,
          borderRadius: 4,
          maxBarThickness: 30,
          yAxisID: 'y',
          order: 2,
        },
        {
          type: 'line',
          label: this.lineLabel,
          data: this.line,
          borderColor: this.lineColor,
          backgroundColor: this.lineColor,
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: this.lineColor,
          pointBorderWidth: 2,
          fill: false,
          yAxisID: 'y1',
          order: 1,
        },
      ],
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
        tooltip: {
          callbacks: {
            label: (ctx: TooltipItem<'line'>) =>
              ctx.dataset.yAxisID === 'y1'
                ? `${ctx.dataset.label}: ${ctx.parsed.y}%`
                : `${ctx.dataset.label}: ${ctx.parsed.y}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Sarabun', size: 11 }, color: '#64727c' } },
        y: {
          position: 'left',
          beginAtZero: true,
          grid: { color: '#eef0f4' },
          ticks: { font: { family: 'Sarabun', size: 11 }, color: '#9aa3af' },
        },
        y1: {
          position: 'right',
          min: 0,
          max: 100,
          grid: { drawOnChartArea: false },
          ticks: {
            font: { family: 'Sarabun', size: 11 },
            color: '#c0ac33',
            callback: (v: number) => v + '%',
          },
        },
      },
    };
  }
}
