import { AbstractControl } from '@angular/forms';

/** selector ของ control host ที่ Angular ติด class .ng-invalid ให้ (app-select / app-textbox ฯลฯ) */
const INVALID_CONTROL_SELECTOR =
  '.ng-invalid[formcontrolname], .ng-invalid[formControlName], .ng-invalid[formgroupname]';

/**
 * เลื่อนหน้าจอ (smooth) ไปยัง control แรกที่ไม่ผ่าน validation แล้วโฟกัสให้
 * @param scope จำกัดขอบเขตการค้นหา (เช่น element ของ form/card) — ถ้าไม่ระบุจะค้นทั้งหน้า
 */
export function scrollToFirstInvalid(scope?: HTMLElement | null): void {
  try {
    const root: ParentNode = scope ?? document;
    const target = root.querySelector<HTMLElement>(INVALID_CONTROL_SELECTOR);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const focusable = target.matches('input, textarea, select')
      ? target
      : target.querySelector<HTMLElement>('input, textarea, select, button, [tabindex]');
    focusable?.focus({ preventScroll: true });
  } catch (error) {
    console.error('scrollToFirstInvalid failed', error);
  }
}

/**
 * ตรวจฟอร์ม: mark ทุกช่องเป็น touched (ให้ข้อความ required เด้ง) แล้วถ้าไม่ผ่าน
 * จะเลื่อนไปยังช่องแรกที่ผิด — คืนค่า true เมื่อฟอร์มผ่าน
 *
 *   if (!markTouchedAndScroll(this.form, hostEl)) return;  // หยุดถ้าไม่ผ่าน
 *
 * @param scope ขอบเขตค้นหาช่องที่ผิด (สำคัญเมื่อมีหลายฟอร์มในหน้าเดียว)
 */
export function markTouchedAndScroll(control: AbstractControl, scope?: HTMLElement | null): boolean {
  control.markAllAsTouched();
  if (control.valid) return true;
  // รอ Angular เรนเดอร์ class .ng-invalid ก่อนแล้วค่อยเลื่อน
  setTimeout(() => scrollToFirstInvalid(scope), 0);
  return false;
}
