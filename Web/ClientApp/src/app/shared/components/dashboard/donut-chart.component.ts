import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { TooltipItem } from 'chart.js';

export interface DonutSegment {
  label: string;
  pct: number;
  color: string;
}

/**
 * Doughnut chart (PrimeNG/Chart.js) with a center total overlay and a custom legend.
 */
@Component({
  selector: 'app-donut-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }

      <div class="relative mx-auto h-48 w-48">
        <p-chart type="doughnut" [data]="data" [options]="options" [style]="{ height: '100%', width: '100%' }" />
        <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-3xl font-extrabold text-on-surface">{{ total }}</span>
          <span class="text-xs text-on-surface-variant">{{ totalLabel }}</span>
        </div>
      </div>

      <ul class="mt-5 space-y-2">
        @for (s of segments; track s.label) {
          <li class="flex items-start gap-2 text-xs">
            <span class="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full" [style.background]="s.color"></span>
            <span class="flex-1 text-on-surface-variant">{{ s.label }}</span>
            <span class="font-bold text-on-surface">{{ s.pct }}%</span>
          </li>
        }
      </ul>
    </div>
  `,
})
export class DonutChartComponent {
  @Input() title = '';
  @Input() total = '';
  @Input() totalLabel = '';
  @Input() segments: DonutSegment[] = [];

  get data(): unknown {
    return {
      labels: this.segments.map(s => s.label),
      datasets: [
        {
          data: this.segments.map(s => s.pct),
          backgroundColor: this.segments.map(s => s.color),
          borderColor: '#ffffff',
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx: TooltipItem<'doughnut'>) => ` ${ctx.label}: ${ctx.parsed}%`,
          },
        },
      },
    };
  }
}
