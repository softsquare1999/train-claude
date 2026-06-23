import { NavigationMenuRecord } from './navigation-menu.model';

/**
 * Mock menu — แทน DB ชั่วคราว
 * เรียงด้วย sortOrder (SEQ), ชั้นด้วย parentMenuCode, โซนด้วย displayZone
 */
export const NAVIGATION_MENU_MOCK: NavigationMenuRecord[] = [
  // ── Top navigation (displayZone: TOP) ──
  { menuCode: 'TOP_HOME',     menuName: 'หน้าหลัก',           routePath: '/',              sortOrder: 1, active: true, displayZone: 'TOP' },
  { menuCode: 'TOP_SEARCH',   menuName: 'ค้นหาพื้นที่เช่า',   routePath: '/search',        sortOrder: 2, active: true, displayZone: 'TOP' },
  { menuCode: 'TOP_SERVICE',  menuName: 'แจ้งบริการต่างๆ',   routePath: '/services',      sortOrder: 3, active: true, displayZone: 'TOP' },
  { menuCode: 'TOP_DOWNLOAD', menuName: 'ดาวน์โหลด',          routePath: '/downloads',     sortOrder: 4, active: true, displayZone: 'TOP' },
  { menuCode: 'TOP_ABOUT',    menuName: 'เกี่ยวกับเรา',       routePath: '/about',         sortOrder: 5, active: true, displayZone: 'TOP' },
  
  // ── Sidebar — Demo ──
  { menuCode: 'SIDE_DEMO', menuName: 'Demo', sortOrder: 1, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-palette' },
  // ── Sidebar — Demo ──
  { menuCode: 'SIDE_DEMO', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO', routePath: '/demo', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DEMO_01', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO01 - Master Data', routePath: '/demo/master', sortOrder: 2, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DEMO_02', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO02 - Transaction Data', routePath: '/demo/transaction', sortOrder: 3, active: true, displayZone: 'SIDE' },

  // { menuCode: 'SIDE_DEMO_01', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO01 - รายงานตัวอย่าง', routePath: '/demo/demo01', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — Dashboard ──
  { menuCode: 'SIDE_DASH',    menuName: 'Dashboard',          routePath: '/dashboard',     sortOrder: 10, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-chart-bar' },
  // ── Sidebar — จัดการข้อมูลผู้ใช้งาน ──
  { menuCode: 'SIDE_USER',    menuName: 'จัดการข้อมูลผู้ใช้งาน', sortOrder: 20, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-users' },
  { menuCode: 'SIDE_USER_01', parentMenuCode: 'SIDE_USER', menuName: 'จัดการผู้ใช้งาน',           routePath: '/mt/users',       sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_USER_02', parentMenuCode: 'SIDE_USER', menuName: 'จัดการโปรไฟล์',             routePath: '/mt/profiles',    sortOrder: 2, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_USER_03', parentMenuCode: 'SIDE_USER', menuName: 'จัดการเมนู',                routePath: '/mt/eremt09',     sortOrder: 3, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_USER_04', parentMenuCode: 'SIDE_USER', menuName: 'ประวัติการเข้าใช้งานระบบ', routePath: '/mt/access-log', sortOrder: 4, active: true, displayZone: 'SIDE' },

  // ── Sidebar — แฟ้มข้อมูลหลัก ──
  { menuCode: 'SIDE_MASTER',  menuName: 'แฟ้มข้อมูลหลัก', sortOrder: 30, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-table' },
  { menuCode: 'SIDE_MST_01',  parentMenuCode: 'SIDE_MASTER', menuName: 'กำหนดข้อมูลที่อยู่ (จังหวัด, อำเภอ, ตำบล, รหัสไปรษณีย์)', routePath: '/mt/address', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_MST_02',  parentMenuCode: 'SIDE_MASTER', menuName: 'ค้นหาข้อมูลพื้นที่เช่าอัตราค่าเช่า และเงื่อนไขพื้นที่เช่า', routePath: '/mt/rental-rates', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — การจัดการข้อมูล ──
  { menuCode: 'SIDE_DATA',    menuName: 'การจัดการข้อมูล', sortOrder: 40, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-database' },
  { menuCode: 'SIDE_DAT_01',  parentMenuCode: 'SIDE_DATA', menuName: 'จัดการข้อมูลข่าวสาร/ลงประกาศพื้นที่เช่า', routePath: '/mt/news', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DAT_02',  parentMenuCode: 'SIDE_DATA', menuName: 'จัดการรายการเอกสารดาวน์โหลด', routePath: '/mt/doc-downloads', sortOrder: 2, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DAT_03',  parentMenuCode: 'SIDE_DATA', menuName: 'จัดการเอกสารข้อกำหนดเงื่อนไขการจองพื้นที่', routePath: '/mt/booking-terms', sortOrder: 3, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DAT_04',  parentMenuCode: 'SIDE_DATA', menuName: 'จัดการเอกสารแนบประกอบของการจองพื้นที่', routePath: '/mt/booking-attachments', sortOrder: 4, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DAT_05',  parentMenuCode: 'SIDE_DATA', menuName: 'สอบถามคำขอรับบริการหรือคำร้องต่าง ๆ', routePath: '/mt/service-requests', sortOrder: 5, active: true, displayZone: 'SIDE' },

  // ── Sidebar — ตั้งค่าเกี่ยวกับระบบ ──
  { menuCode: 'SIDE_SYS',     menuName: 'ตั้งค่าเกี่ยวกับระบบ', sortOrder: 50, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-cog' },
  { menuCode: 'SIDE_SYS_01',  parentMenuCode: 'SIDE_SYS', menuName: 'จัดการข้อมูลระบบ', routePath: '/mt/system-info', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_SYS_02',  parentMenuCode: 'SIDE_SYS', menuName: 'จัดการข้อมูลรายละเอียดทั่วไป', routePath: '/mt/general-details', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — นโยบายรหัสผ่าน (ไม่มีลูก) ──
  { menuCode: 'SIDE_PWD',     menuName: 'นโยบายรหัสผ่าน', routePath: '/mt/password-policy', sortOrder: 60, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-lock' },
];
