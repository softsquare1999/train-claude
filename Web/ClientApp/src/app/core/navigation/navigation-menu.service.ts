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

  /** Load menus — use mock until API/DB is ready */
  loadMenus(): void {
    try {
      this.records.set([...NAVIGATION_MENU_MOCK]);
    } catch (error) {
      console.error('[NavigationMenuService] loadMenus error:', error);
      this.records.set([]);
    }
  }

  /** Top bar menus — root + displayZone TOP, sorted by SEQ, max 8 */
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

  /** Sidebar menus — tree built from parent + displayZone SIDE */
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

  /** Sidebar menus as a flat list per Figma */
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
