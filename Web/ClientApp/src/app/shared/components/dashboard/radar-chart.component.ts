import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { ChartSeries } from './dashboard.models';

/**
 * Radar chart — score across multiple dimensions (e.g. service-quality metrics).
 */
@Component({
  selector: 'app-radar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="h-72">
        <p-chart type="radar" [data]="data" [options]="options" [style]="{ height: '100%' }" />
      </div>
    </div>
  `,
})
export class RadarChartComponent {
  @Input() title = '';
  @Input() labels: string[] = [];
  @Input() series: ChartSeries[] = [];

  get data(): unknown {
    return {
      labels: this.labels,
      datasets: this.series.map(s => ({
        label: s.label,
        data: s.data,
        borderColor: s.color,
        backgroundColor: s.fill ?? this.toRgba(s.color, 0.15),
        borderWidth: 2,
        pointBackgroundColor: s.color,
        pointRadius: 3,
      })),
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { usePointStyle: true, boxWidth: 8, font: { family: 'Sarabun', size: 12 }, color: '#64727c' },
        },
      },
      scales: {
        r: {
          beginAtZero: true,
          suggestedMax: 100,
          grid: { color: '#e8e8ef' },
          angleLines: { color: '#e8e8ef' },
          pointLabels: { font: { family: 'Sarabun', size: 12 }, color: '#424751' },
          ticks: { display: false, stepSize: 20 },
        },
      },
    };
  }

  /** Convert a #rrggbb hex to an rgba() string */
  private toRgba(hex: string, alpha: number): string {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
