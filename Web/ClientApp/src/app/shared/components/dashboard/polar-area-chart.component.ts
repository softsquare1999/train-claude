import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DonutSegment } from './donut-chart.component';

/** Polar area chart — slices share angle, radius encodes value. */
@Component({
  selector: 'app-polar-area-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="mx-auto h-56 w-56">
        <p-chart type="polarArea" [data]="data" [options]="options" [style]="{ height: '100%', width: '100%' }" />
      </div>
      <ul class="mt-5 space-y-2">
        @for (s of segments; track s.label) {
          <li class="flex items-start gap-2 text-xs">
            <span class="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full" [style.background]="s.color"></span>
            <span class="flex-1 text-on-surface-variant">{{ s.label }}</span>
            <span class="font-bold text-on-surface">{{ s.pct }}</span>
          </li>
        }
      </ul>
    </div>
  `,
})
export class PolarAreaChartComponent {
  @Input() title = '';
  @Input() segments: DonutSegment[] = [];

  get data(): unknown {
    return {
      labels: this.segments.map(s => s.label),
      datasets: [{
        data: this.segments.map(s => s.pct),
        backgroundColor: this.segments.map(s => this.toRgba(s.color, 0.65)),
        borderColor: '#ffffff',
        borderWidth: 1,
      }],
    };
  }

  get options(): unknown {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { r: { grid: { color: '#e8e8ef' }, ticks: { display: false } } },
    };
  }

  private toRgba(hex: string, alpha: number): string {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
