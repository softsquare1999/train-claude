import { Component, ChangeDetectionStrategy, Input } from '@angular/core';

@Component({
  selector: 'app-no-data',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full',
    '[class.dad-no-data--table]': 'layout === "table"',
  },
  template: `
    <div
      class="flex flex-col items-center justify-center gap-2 text-on-surface-variant"
      [class.min-h-20]="layout === 'table'"
      [class.py-10]="layout !== 'table'"
    >
      @if (loading) {
        <i class="pi pi-spinner pi-spin text-3xl opacity-70" aria-label="กำลังโหลด"></i>
      } @else {
        <i [class]="icon + ' text-4xl opacity-60'"></i>
        <span class="text-sm">{{ message }}</span>
      }
    </div>
  `,
})
export class NoDataComponent {
  @Input() message = 'ไม่พบข้อมูล';
  @Input() icon = 'pi pi-inbox';
  @Input() loading = false;
  @Input() layout: 'default' | 'table' = 'default';
}
