import { NavigationMenuRecord } from './navigation-menu.model';


export const NAVIGATION_MENU_MOCK: NavigationMenuRecord[] = [
  // ── Top navigation (displayZone: TOP) — public web pages, not programs ──
  { menuCode: 'TOP_HOME',     menuName: 'หน้าหลัก',           routePath: '/',              sortOrder: 1, active: true, displayZone: 'TOP', menuIcon: 'pi pi-home' },
  { menuCode: 'TOP_SEARCH',   menuName: 'ค้นหาพื้นที่เช่า',   routePath: '/search',        sortOrder: 2, active: true, displayZone: 'TOP', menuIcon: 'pi pi-search' },
  { menuCode: 'TOP_SERVICE',  menuName: 'แจ้งบริการต่างๆ',   routePath: '/services',      sortOrder: 3, active: true, displayZone: 'TOP', menuIcon: 'pi pi-file' },
  { menuCode: 'TOP_DOWNLOAD', menuName: 'ดาวน์โหลด',          routePath: '/downloads',     sortOrder: 4, active: true, displayZone: 'TOP', menuIcon: 'pi pi-cloud-upload' },
  { menuCode: 'TOP_ABOUT',    menuName: 'ติดต่อเรา',          routePath: '/about',         sortOrder: 5, active: true, displayZone: 'TOP', menuIcon: 'pi pi-info-circle' },

  // ── Sidebar — Demo (standard component playground) ──
  { menuCode: 'SIDE_DEMO',    menuName: 'Demo',                sortOrder: 1, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-palette' },
  { menuCode: 'SIDE_DEMO_00', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO - Component',     routePath: '/demo',        sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'SIDE_DEMO_01', parentMenuCode: 'SIDE_DEMO', menuName: 'DEMO - Master Data',   routePath: '/demo/demo01', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — Dashboard (EREDH01) ──
  { menuCode: 'EREDH01',      menuName: 'Dashboard',           routePath: '/dh/eredh01',    sortOrder: 10, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-chart-bar' },

  // ── Sidebar — User data management ──
  { menuCode: 'SIDE_USER',    menuName: 'จัดการข้อมูลผู้ใช้งาน', sortOrder: 20, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-users' },
  { menuCode: 'EREMT04',      parentMenuCode: 'SIDE_USER', menuName: 'จัดการผู้ใช้งาน',            routePath: '/mt/eremt04', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT03',      parentMenuCode: 'SIDE_USER', menuName: 'จัดการโปรไฟล์',             routePath: '/mt/eremt03', sortOrder: 2, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT14',      parentMenuCode: 'SIDE_USER', menuName: 'ประวัติการเข้าใช้งานระบบ',  routePath: '/mt/eremt14', sortOrder: 3, active: true, displayZone: 'SIDE' },

  // ── Sidebar — Master data files ──
  { menuCode: 'SIDE_MASTER',  menuName: 'แฟ้มข้อมูลหลัก', sortOrder: 30, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-table' },
  { menuCode: 'EREMT05',      parentMenuCode: 'SIDE_MASTER', menuName: 'กำหนดข้อมูลที่อยู่ (จังหวัด, อำเภอ, ตำบล, รหัสไปรษณีย์)', routePath: '/mt/eremt05', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT16',      parentMenuCode: 'SIDE_MASTER', menuName: 'ค้นหาข้อมูลพื้นที่เช่า อัตราค่าเช่า และเงื่อนไขพื้นที่เช่า', routePath: '/mt/eremt16', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — Data management ──
  { menuCode: 'SIDE_DATA',    menuName: 'การจัดการข้อมูล', sortOrder: 40, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-database' },
  { menuCode: 'EREMT10',      parentMenuCode: 'SIDE_DATA', menuName: 'จัดการข้อมูลข่าวสาร/ลงประกาศพื้นที่เช่า', routePath: '/mt/eremt10', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT11',      parentMenuCode: 'SIDE_DATA', menuName: 'จัดการรายการเอกสารดาวน์โหลด', routePath: '/mt/eremt11', sortOrder: 2, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT12',      parentMenuCode: 'SIDE_DATA', menuName: 'จัดการข้อกำหนดเงื่อนไขการจองพื้นที่', routePath: '/mt/eremt12', sortOrder: 3, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT13',      parentMenuCode: 'SIDE_DATA', menuName: 'จัดการเอกสารแนบประกอบของการจองพื้นที่', routePath: '/mt/eremt13', sortOrder: 4, active: true, displayZone: 'SIDE' },
  { menuCode: 'ERETR03A',     parentMenuCode: 'SIDE_DATA', menuName: 'ค้นหาคำขอรับบริการหรือคำร้องต่าง ๆ', routePath: '/tr/eretr03a', sortOrder: 5, active: true, displayZone: 'SIDE' },

  // ── Sidebar — System settings ──
  { menuCode: 'SIDE_SYS',     menuName: 'ตั้งค่าเกี่ยวกับระบบ', sortOrder: 50, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-cog' },
  { menuCode: 'EREMT08',      parentMenuCode: 'SIDE_SYS', menuName: 'จัดการข้อมูลระบบ', routePath: '/mt/eremt08', sortOrder: 1, active: true, displayZone: 'SIDE' },
  { menuCode: 'EREMT06',      parentMenuCode: 'SIDE_SYS', menuName: 'กำหนดตั้งค่ารายละเอียดทั่วไป', routePath: '/mt/eremt06', sortOrder: 2, active: true, displayZone: 'SIDE' },

  // ── Sidebar — Password policy (EREMT07, no children) ──
  { menuCode: 'EREMT07',      menuName: 'นโยบายรหัสผ่าน', routePath: '/mt/eremt07', sortOrder: 60, active: true, displayZone: 'SIDE', menuIcon: 'pi pi-lock' },
];
