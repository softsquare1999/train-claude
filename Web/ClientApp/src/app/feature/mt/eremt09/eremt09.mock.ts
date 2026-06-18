import { MenuItem, MenuMaster, PageRequest, PageResult } from './eremt09.model';

export const MOCK_MENUS: MenuItem[] = [
  // ชั้น 1 — แม่
  {
    menuCode: 'RENTAL',
    parentMenuCode: null,
    menuIcon: 'pi pi-building',
    routePath: '/rental',
    sortOrder: 1,
    active: true,
    menuName: 'ระบบจองพื้นที่เช่า',
    menuLabels: [
      { languageCode: 'th', menuName: 'ระบบจองพื้นที่เช่า' },
      { languageCode: 'en', menuName: 'Rental Booking System' }
    ]
  },
  {
    menuCode: 'MANAGE',
    parentMenuCode: null,
    menuIcon: 'pi pi-cog',
    routePath: '/manage',
    sortOrder: 2,
    active: true,
    menuName: 'ระบบจัดการ',
    menuLabels: [
      { languageCode: 'th', menuName: 'ระบบจัดการ' },
      { languageCode: 'en', menuName: 'Management System' }
    ]
  },

  // ชั้น 2 — ลูก
  {
    menuCode: 'RENTAL-BOOK',
    parentMenuCode: 'RENTAL',
    menuIcon: 'pi pi-calendar-plus',
    routePath: '/rental/booking',
    sortOrder: 1,
    active: true,
    menuName: 'จองพื้นที่',
    menuLabels: [
      { languageCode: 'th', menuName: 'จองพื้นที่' },
      { languageCode: 'en', menuName: 'Book Space' }
    ]
  },
  {
    menuCode: 'RENTAL-CONTRACT',
    parentMenuCode: 'RENTAL',
    menuIcon: 'pi pi-file-edit',
    routePath: '/rental/contract',
    sortOrder: 2,
    active: true,
    menuName: 'สัญญาเช่า',
    menuLabels: [
      { languageCode: 'th', menuName: 'สัญญาเช่า' },
      { languageCode: 'en', menuName: 'Lease Contract' }
    ]
  },
  {
    menuCode: 'MANAGE-MENU',
    parentMenuCode: 'MANAGE',
    menuIcon: 'pi pi-list',
    routePath: '/mt/eremt09',
    sortOrder: 1,
    active: true,
    menuName: 'จัดการเมนู',
    menuLabels: [
      { languageCode: 'th', menuName: 'จัดการเมนู' },
      { languageCode: 'en', menuName: 'Menu Management' }
    ]
  },
  {
    menuCode: 'MANAGE-USER',
    parentMenuCode: 'MANAGE',
    menuIcon: 'pi pi-users',
    routePath: '/mt/user',
    sortOrder: 2,
    active: false,
    menuName: 'จัดการผู้ใช้',
    menuLabels: [
      { languageCode: 'th', menuName: 'จัดการผู้ใช้' },
      { languageCode: 'en', menuName: 'User Management' }
    ]
  },

  // ชั้น 3 — หลาน
  {
    menuCode: 'RENTAL-BOOK-NEW',
    parentMenuCode: 'RENTAL-BOOK',
    menuIcon: 'pi pi-plus-circle',
    routePath: '/rental/booking/new',
    sortOrder: 1,
    active: true,
    menuName: 'จองใหม่',
    menuLabels: [
      { languageCode: 'th', menuName: 'จองใหม่' },
      { languageCode: 'en', menuName: 'New Booking' }
    ]
  },
  {
    menuCode: 'RENTAL-BOOK-LIST',
    parentMenuCode: 'RENTAL-BOOK',
    menuIcon: 'pi pi-table',
    routePath: '/rental/booking/list',
    sortOrder: 2,
    active: true,
    menuName: 'รายการจอง',
    menuLabels: [
      { languageCode: 'th', menuName: 'รายการจอง' },
      { languageCode: 'en', menuName: 'Booking List' }
    ]
  }
];

export const MOCK_MASTER: MenuMaster = {
  langCodes: [
    { value: 'th', text: 'ภาษาไทย' },
    { value: 'en', text: 'English' }
  ],
  parentMenus: MOCK_MENUS
    .filter(m => !m.parentMenuCode)
    .map(m => ({ value: m.menuCode, text: `${m.menuCode} — ${m.menuName}` }))
};

export function getMockPage(request: PageRequest): PageResult<MenuItem> {
  const keyword = (request.keyword ?? '').toLowerCase();
  const filtered = keyword
    ? MOCK_MENUS.filter(m =>
        m.menuCode.toLowerCase().includes(keyword) ||
        (m.menuName ?? '').toLowerCase().includes(keyword)
      )
    : [...MOCK_MENUS];

  const start = request.page * request.size;
  return {
    content:       filtered.slice(start, start + request.size),
    totalElements: filtered.length,
    page:          request.page,
    size:          request.size
  };
}
