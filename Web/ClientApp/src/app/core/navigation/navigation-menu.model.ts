/** Menu display zone — matches a column in the DB (e.g. DISPLAY_ZONE) */
export type MenuDisplayZone = 'TOP' | 'SIDE';

/**
 * Menu record from the DB (temporary mock until the API is ready)
 * - sortOrder = SEQ used for ordering
 * - parentMenuCode = child layer
 * - displayZone = TOP (top bar, max 8) | SIDE (sidebar)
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

/** Flat sidebar list per Figma (parent → children in sequence) */
export type SidebarNavKind = 'link' | 'parent' | 'child';

export interface SidebarNavItem extends NavigationMenuRecord {
  kind: SidebarNavKind;
}

/** Maximum number of top bar menu items per design */
export const MAX_TOP_MENU_ITEMS = 8;
