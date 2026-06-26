import { Component, ChangeDetectionStrategy, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

/**
 * app-toolbar — แถบเครื่องมือเหนือเนื้อหา (ปุ่มย้อนกลับซ้าย + ปุ่ม action ขวา)
 *
 * อยู่ในคอลัมน์ content (ขวาของ sidebar) และ sticky เกาะใต้ top header เมื่อ scroll
 *
 *   <app-toolbar backPath="/demo/master" backLabel="ย้อนกลับ">
 *     <p-button appAction="save" label="บันทึก" (onClick)="save()" />
 *   </app-toolbar>
 */
@Component({
  selector: 'app-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ButtonModule],
  styles: [`
    /* sticky ที่ :host (ลูกของ content ที่สูง) — เกาะใต้ top header (68px) */
    :host {
      display: block;
      position: sticky;
      top: var(--dad-toolbar-top, 0);
      z-index: var(--z-toolbar);
      /* bleed ออกเต็มความกว้างของ content (หักล้าง padding ของ .dad-shell__main) */
      margin-left: calc(-1 * var(--dad-content-pad, 0px));
      margin-right: calc(-1 * var(--dad-content-pad, 0px));
      /* toolbar ชิดใต้ header — หักล้าง padding-top ของหน้า (routed component) จนเหลือ 0
         scroll container (.dad-shell__main) ไม่มี padding-top แล้ว → ตอน sticky จึงเกาะสนิทไม่มีแถบโผล่ */
      margin-top: calc(-1 * var(--dad-content-top, 16px));
    }
    .toolbar {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      background: #ffffff;
      border-bottom: 1px solid #dce4ea;
      box-shadow: 0 2px 6px -2px rgba(0, 0, 0, 0.08);
      /* padding แนวนอน = content-pad → ปุ่ม inset ตรงกับฟอร์ม */
      padding: 10px var(--dad-content-pad, 24px);
      margin-bottom: 16px;
    }
    .spacer { flex: 1; }
  `],
  template: `
    <div class="toolbar">
      @if (showBack) {
        <p-button [label]="backLabel" [icon]="backIcon" [outlined]="true"
          severity="secondary" (onClick)="goBack()" />
      }
      <div class="spacer"></div>
      <ng-content />
    </div>
  `,
})
export class ToolbarComponent {
  @Input() backPath = '';
  /** ข้อความข้างปุ่มย้อนกลับ (เว้นว่าง = ไอคอนอย่างเดียว) */
  @Input() backLabel = '';
  /** ไอคอนปุ่มย้อนกลับ */
  @Input() backIcon = 'pi pi-undo';
  /** แสดง/ซ่อนปุ่มย้อนกลับ */
  @Input() showBack = true;

  private readonly router = inject(Router);

  goBack(): void {
    if (this.backPath) this.router.navigate([this.backPath]);
    else window.history.back();
  }
}
