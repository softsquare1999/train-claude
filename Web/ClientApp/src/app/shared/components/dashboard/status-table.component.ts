import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusRow, StatusTone } from './dashboard.models';

/**
 * Status data table — recent records with colored status tags.
 */
@Component({
  selector: 'app-status-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-outline-variant/60 text-left text-xs text-on-surface-variant">
              <th class="pb-2 pr-3 font-medium">{{ colCode }}</th>
              <th class="pb-2 pr-3 font-medium">{{ colType }}</th>
              <th class="pb-2 pr-3 font-medium">{{ colDate }}</th>
              <th class="pb-2 text-right font-medium">{{ colStatus }}</th>
            </tr>
          </thead>
          <tbody>
            @for (r of rows; track r.code) {
              <tr class="border-b border-outline-variant/30 last:border-0">
                <td class="py-2.5 pr-3 font-semibold text-primary whitespace-nowrap">{{ r.code }}</td>
                <td class="py-2.5 pr-3 text-on-surface">{{ r.type }}</td>
                <td class="py-2.5 pr-3 text-on-surface-variant whitespace-nowrap">{{ r.date }}</td>
                <td class="py-2.5 text-right">
                  <span class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold" [class]="tagClass(r.tone)">
                    <span class="h-1.5 w-1.5 rounded-full" [class]="dotClass(r.tone)"></span>{{ r.statusLabel }}
                  </span>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class StatusTableComponent {
  @Input() title = '';
  @Input() colCode = 'เลขที่คำขอ';
  @Input() colType = 'ประเภท';
  @Input() colDate = 'วันที่';
  @Input() colStatus = 'สถานะ';
  @Input() rows: StatusRow[] = [];

  tagClass(tone: StatusTone): string {
    switch (tone) {
      case 'success': return 'bg-success/10 text-success';
      case 'warning': return 'bg-[#b7791f]/10 text-[#b7791f]';
      case 'danger': return 'bg-error/10 text-error';
      case 'info': return 'bg-primary/10 text-primary';
      default: return 'bg-surface-container-high text-on-surface-variant';
    }
  }

  dotClass(tone: StatusTone): string {
    switch (tone) {
      case 'success': return 'bg-success';
      case 'warning': return 'bg-[#b7791f]';
      case 'danger': return 'bg-error';
      case 'info': return 'bg-primary';
      default: return 'bg-outline';
    }
  }
}
