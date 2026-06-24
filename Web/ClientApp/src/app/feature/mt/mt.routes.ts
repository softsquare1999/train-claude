import { Routes } from '@angular/router';

/**
 * Master (EREMT01–16) — route slug = รหัส program ตัวพิมพ์เล็ก
 *
 * เพิ่มหน้าจอใหม่ตาม pattern นี้ (ตัวอย่าง EREMT04 จัดการผู้ใช้งาน):
 *
 *   {
 *     path: 'eremt04',
 *     loadComponent: () =>
 *       import('./eremt04/list/eremt04.component').then(m => m.Eremt04Component),
 *     data: { code: 'EREMT04', title: 'จัดการผู้ใช้งาน' },
 *   },
 *
 * suffix A/B/C = หน้าจอย่อยของ feature เดียวกัน → แยกเป็น subfolder
 *   เช่น EREMT01A ค้นหา = list/, EREMT01B ดู = view/, EREMT01C ลงทะเบียน = form/
 */
export const MT_ROUTES: Routes = [
  // ยังไม่มีหน้าจอ — เพิ่ม route ตาม pattern ด้านบนเมื่อสร้าง feature จริง
];
