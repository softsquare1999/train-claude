import { Directive, Input, OnInit, inject } from '@angular/core';
import { Button } from 'primeng/button';

/**
 * ชนิดปุ่มตามความหมายการใช้งาน — directive จะกำหนด severity/outlined ให้อัตโนมัติ
 * เพื่อให้สีปุ่มเป็นมาตรฐานเดียวกันทั้งระบบ โดยไม่ต้องจำว่าปุ่มไหนใช้สีอะไร
 */
export type AppButtonAction =
  | 'cancel'   // ยกเลิก    → แดง (เส้น)
  | 'delete'   // ลบ        → แดง (เส้น)
  | 'export'   // ส่งออก    → ฟ้า info
  | 'save'     // บันทึก    → primary
  | 'confirm'  // ยืนยัน    → primary
  | 'search'   // ค้นหา     → primary
  | 'add'      // เพิ่ม      → primary (น้ำเงิน)
  | 'back';    // ย้อนกลับ  → เทา (เส้น)

interface ActionPreset {
  severity?: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
  outlined?: boolean;
  /** icon มาตรฐาน — ใช้เมื่อไม่ได้ระบุ icon เองบนปุ่ม */
  icon?: string;
}

const ACTION_PRESETS: Record<AppButtonAction, ActionPreset> = {
  cancel:  { severity: 'danger',    outlined: true, icon: 'pi pi-times' },
  delete:  { severity: 'danger',    outlined: true, icon: 'pi pi-trash' },
  export:  { severity: 'info',                      icon: 'pi pi-file-export' },
  save:    { severity: 'primary',                   icon: 'pi pi-save' },
  confirm: { severity: 'primary',                   icon: 'pi pi-check' },
  search:  { severity: 'primary',                   icon: 'pi pi-search' },
  add:     { severity: 'primary',                   icon: 'pi pi-plus' },
  back:    { severity: 'secondary', outlined: true, icon: 'pi pi-arrow-left' },
};

/**
 * appAction — กำหนดสี/รูปแบบปุ่มตามชนิดให้อัตโนมัติ
 *
 *   <p-button appAction="cancel" label="ยกเลิก" />   → เส้นแดง
 *   <p-button appAction="delete" label="ลบ" />        → เส้นแดง
 *   <p-button appAction="export" label="ส่งออก" />    → ฟ้า info
 *
 * ถ้าระบุ severity/outlined เองบน p-button จะถือว่าตั้งใจ override ได้
 */
@Directive({
  selector: 'p-button[appAction]',
  standalone: true,
})
export class ButtonActionDirective implements OnInit {
  @Input('appAction') action!: AppButtonAction;
  private readonly button = inject(Button);

  ngOnInit(): void {
    try {
      const preset = ACTION_PRESETS[this.action];
      if (!preset) {
        console.warn(`[appAction] ไม่รู้จักชนิดปุ่ม "${this.action}"`);
        return;
      }
      if (preset.severity !== undefined) this.button.severity = preset.severity;
      if (preset.outlined !== undefined) this.button.outlined = preset.outlined;
      if (preset.icon && !this.button.icon) this.button.icon = preset.icon;
    } catch (error) {
      console.error('ButtonActionDirective.ngOnInit failed', error);
    }
  }
}
