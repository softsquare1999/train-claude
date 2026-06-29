import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/** Calendar-style heatmap — intensity grid (e.g. booking density by day). */
@Component({
  selector: 'app-heatmap',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      <div class="mb-4 flex items-center justify-between">
        @if (title) { <h3 class="text-base font-bold text-on-surface">{{ title }}</h3> }
        <div class="flex items-center gap-1.5 text-xs text-on-surface-variant">
          <span>น้อย</span>
          @for (a of legendSteps; track a) {
            <span class="h-3 w-3 rounded-sm" [style.background]="cellColor(a * maxValue)"></span>
          }
          <span>มาก</span>
        </div>
      </div>

      <div class="flex gap-2">
        <!-- day labels -->
        <div class="flex flex-col justify-between py-0.5 pr-1 text-[10px] text-on-surface-variant">
          @for (d of dayLabels; track d) { <span class="h-4 leading-4">{{ d }}</span> }
        </div>
        <!-- weeks as columns -->
        <div class="flex flex-1 gap-1.5">
          @for (week of weeks; track $index) {
            <div class="flex flex-1 flex-col gap-1.5">
              @for (v of week; track $index) {
                <span class="aspect-square w-full rounded-sm" [style.background]="cellColor(v)" [title]="v"></span>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class HeatmapComponent {
  @Input() title = '';
  @Input() dayLabels: string[] = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
  /** Each inner array is one week's 7 day values */
  @Input() weeks: number[][] = [];
  @Input() color = '#1F3F8F';
  @Input() max = 0;

  readonly legendSteps = [0.15, 0.4, 0.65, 1];

  get maxValue(): number {
    if (this.max) return this.max;
    const all = this.weeks.flat();
    return all.length ? Math.max(...all) : 1;
  }

  cellColor(v: number): string {
    const intensity = this.maxValue ? v / this.maxValue : 0;
    if (intensity <= 0) return '#eef0f4';
    const alpha = 0.18 + intensity * 0.82;
    const h = this.color.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
  }
}
