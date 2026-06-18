export interface MenuLabel {
  languageCode: string;
  langName?: string;
  menuName: string;
}

export interface MenuItem {
  menuCode: string;
  parentMenuCode?: string | null;
  menuIcon?: string;
  routePath: string;
  sortOrder: number;
  active: boolean;
  /** TOP = แถบบน (สูงสุด 8) | SIDE = sidebar */
  displayZone?: 'TOP' | 'SIDE';
  menuLabels: MenuLabel[];
  menuName?: string;
  rowVersion?: string;
}

export interface LangCode {
  value: string;
  text: string;
}

export interface ParentMenu {
  value: string;
  text: string;
}

export interface MenuMaster {
  langCodes: LangCode[];
  parentMenus: ParentMenu[];
}

export interface PageResult<T> {
  content: T[];
  totalElements: number;
  page: number;
  size: number;
}

export interface PageRequest {
  page: number;
  size: number;
  keyword?: string;
  sortField?: string;
  sortOrder?: number;
}
