import { Component, Input } from '@angular/core';

/**
 * app-no-data — สถานะ "ไม่พบข้อมูล" (empty state) กลาง
 * ใช้ใน emptymessage ของ p-table หรือที่ใดก็ได้ที่ต้องการแสดงเมื่อไม่มีข้อมูล
 */
@Component({
  selector: 'app-no-data',
  standalone: true,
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
