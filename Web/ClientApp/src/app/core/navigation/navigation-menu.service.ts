import { Injectable, signal } from '@angular/core';
import {
  MAX_TOP_MENU_ITEMS,
  NavigationMenuRecord,
  SidebarMenuNode,
  SidebarNavItem,
} from './navigation-menu.model';
import { NAVIGATION_MENU_MOCK } from './navigation-menu.mock';

@Injectable({ providedIn: 'root' })
export class NavigationMenuService {
  private readonly records = signal<NavigationMenuRecord[]>([]);

  constructor() {
    try {
      this.loadMenus();
    } catch (error) {
      console.error('[NavigationMenuService] constructor error:', error);
    }
  }

  /** โหลดเมนู — ใช้ mock จนกว่า API/DB พร้อม */
  loadMenus(): void {
    try {
      this.records.set([...NAVIGATION_MENU_MOCK]);
    } catch (error) {
      console.error('[NavigationMenuService] loadMenus error:', error);
      this.records.set([]);
    }
  }

  /** เมนูแถบบน — root + displayZone TOP, เรียง SEQ, สูงสุด 8 */
  getTopMenus(): NavigationMenuRecord[] {
    try {
      return this.records()
        .filter(m => m.active && m.displayZone === 'TOP' && !m.parentMenuCode)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .slice(0, MAX_TOP_MENU_ITEMS);
    } catch (error) {
      console.error('[NavigationMenuService] getTopMenus error:', error);
      return [];
    }
  }

  /** เมนู sidebar — tree จาก parent + displayZone SIDE */
  getSidebarTree(): SidebarMenuNode[] {
    try {
      const sideRecords = this.records()
        .filter(m => m.active && m.displayZone === 'SIDE');
      return this.buildTree(sideRecords, null);
    } catch (error) {
      console.error('[NavigationMenuService] getSidebarTree error:', error);
      return [];
    }
  }

  /** เมนู sidebar แบบ flat list ตาม Figma */
  getSidebarFlatNav(): SidebarNavItem[] {
    try {
      const flat: SidebarNavItem[] = [];
      for (const node of this.getSidebarTree()) {
        if (node.children.length) {
          flat.push({ ...node, kind: 'parent' });
          for (const child of node.children) {
            flat.push({ ...child, kind: 'child' });
          }
        } else {
          flat.push({ ...node, kind: 'link' });
        }
      }
      return flat;
    } catch (error) {
      console.error('[NavigationMenuService] getSidebarFlatNav error:', error);
      return [];
    }
  }

  private buildTree(
    records: NavigationMenuRecord[],
    parentCode: string | null
  ): SidebarMenuNode[] {
    try {
      return records
        .filter(m => (m.parentMenuCode ?? null) === parentCode)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map(m => ({
          ...m,
          children: this.buildTree(records, m.menuCode),
        }));
    } catch (error) {
      console.error('[NavigationMenuService] buildTree error:', error);
      return [];
    }
  }
}
