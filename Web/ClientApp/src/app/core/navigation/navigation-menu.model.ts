/** โซนแสดงผลเมนู — ตรงกับ column ใน DB (เช่น DISPLAY_ZONE) */
export type MenuDisplayZone = 'TOP' | 'SIDE';

/**
 * รายการเมนูจาก DB (mock ชั่วคราวจนกว่า API พร้อม)
 * - sortOrder = SEQ สำหรับเรียงลำดับ
 * - parentMenuCode = layer ชั้นลูก
 * - displayZone = TOP (แถบบน, สูงสุด 8) | SIDE (sidebar)
 */
export interface NavigationMenuRecord {
  menuCode: string;
  parentMenuCode?: string | null;
  menuName: string;
  menuIcon?: string;
  routePath?: string;
  sortOrder: number;
  active: boolean;
  displayZone: MenuDisplayZone;
}

export interface SidebarMenuNode extends NavigationMenuRecord {
  children: SidebarMenuNode[];
}

/** รายการ sidebar แบบ flat ตาม Figma (parent → children ต่อกัน) */
export type SidebarNavKind = 'link' | 'parent' | 'child';

export interface SidebarNavItem extends NavigationMenuRecord {
  kind: SidebarNavKind;
}

/** จำนวนเมนูแถบบนสูงสุดตาม design */
export const MAX_TOP_MENU_ITEMS = 8;
