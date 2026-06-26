import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DonutSegment } from './donut-chart.component';
import { TooltipItem } from 'chart.js';

/** Pie chart with a custom legend. */
@Component({
  selector: 'app-pie-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="mx-auto h-52 w-52">
        <p-chart type="pie" [data]="data" [options]="options" [style]="{ height: '100%', width: '100%' }" />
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
export class PieChartComponent {
  @Input() title = '';
  @Input() segments: DonutSegment[] = [];

  get data(): unknown {
    return {
      labels: this.segments.map(s => s.label),
      datasets: [{
        data: this.segments.map(s => s.pct),
        backgroundColor: this.segments.map(s => s.color),
        borderColor: '#ffffff',
        borderWidth: 2,
      }],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx: TooltipItem<'pie'>) => ` ${ctx.label}: ${ctx.parsed}%` } },
      },
    };
  }
}
