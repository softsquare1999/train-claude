import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TopArea {
  rank: number;
  name: string;
  rate: string;
  revenue: string;
}

/**
 * Ranking table — e.g. top rented areas with occupancy rate and monthly revenue.
 */
@Component({
  selector: 'app-top-areas-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-outline-variant/60 text-left text-xs text-on-surface-variant">
            <th class="pb-2 font-medium">{{ colName }}</th>
            <th class="pb-2 text-center font-medium">{{ colRate }}</th>
            <th class="pb-2 text-right font-medium">{{ colRevenue }}</th>
          </tr>
        </thead>
        <tbody>
          @for (t of rows; track t.name) {
            <tr class="border-b border-outline-variant/30 last:border-0">
              <td class="py-2.5">
                <span class="inline-flex items-center gap-2">
                  <span class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{{ t.rank }}</span>
                  <span class="font-medium text-on-surface">{{ t.name }}</span>
                </span>
              </td>
              <td class="py-2.5 text-center font-semibold text-success">{{ t.rate }}</td>
              <td class="py-2.5 text-right font-semibold text-on-surface">{{ t.revenue }} {{ unit }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TopAreasTableComponent {
  @Input() title = '';
  @Input() unit = '฿';
  @Input() colName = 'พื้นที่';
  @Input() colRate = 'อัตราการเช่า';
  @Input() colRevenue = 'รายได้/เดือน';
  @Input() rows: TopArea[] = [];
}
