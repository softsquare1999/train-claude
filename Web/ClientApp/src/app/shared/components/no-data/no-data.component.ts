import { Component, ChangeDetectionStrategy, Input } from '@angular/core';

/**
 * app-no-data — shared "no data found" (empty state)
 * Used in the emptymessage of p-table or anywhere a no-data display is needed
 */
@Component({
  selector: 'app-no-data',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex flex-col items-center justify-center gap-2 py-10 text-on-surface-variant">
      <i [class]="icon + ' text-4xl opacity-60'"></i>
      <span class="text-sm">{{ message }}</span>
    </div>
  `,
})
export class NoDataComponent {
  @Input() message = 'ไม่พบข้อมูล';
  @Input() icon = 'pi pi-inbox';
}
