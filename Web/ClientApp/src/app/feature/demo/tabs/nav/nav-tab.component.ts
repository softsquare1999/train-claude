import { Component, inject } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenubarModule } from 'primeng/menubar';
import { MenuModule } from 'primeng/menu';
import { ContextMenuModule } from 'primeng/contextmenu';
import { PanelMenuModule } from 'primeng/panelmenu';
import { ButtonModule } from 'primeng/button';
import { MessageService, MenuItem } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-demo-nav-tab',
  standalone: true,
  imports: [BreadcrumbModule, MenubarModule, MenuModule, ContextMenuModule, PanelMenuModule, ButtonModule, CardComponent],
  templateUrl: './nav-tab.component.html',
})
export class DemoNavTabComponent {
  private readonly messageService = inject(MessageService);

  breadcrumbItems: MenuItem[] = [
    { label: 'หน้าหลัก', icon: 'pi pi-home', routerLink: '/' },
    { label: 'ระบบจัดการ' },
    { label: 'EREMT09' },
  ];

  menuItems: MenuItem[] = [
    { label: 'บันทึก', icon: 'pi pi-save',   command: () => this.toast('success', 'บันทึกแล้ว') },
    { label: 'แก้ไข',  icon: 'pi pi-pencil', command: () => this.toast('info', 'แก้ไข') },
    { separator: true },
    { label: 'ลบ',     icon: 'pi pi-trash',  command: () => this.toast('warn', 'ลบ') },
  ];

  menubarItems: MenuItem[] = [
    { label: 'ไฟล์', icon: 'pi pi-file', items: [
      { label: 'ใหม่',  icon: 'pi pi-plus', command: () => this.toast('info', 'ใหม่') },
      { label: 'เปิด',  icon: 'pi pi-folder-open' },
      { separator: true },
      { label: 'บันทึก', icon: 'pi pi-save', command: () => this.toast('success', 'บันทึก') },
    ]},
    { label: 'แก้ไข',  icon: 'pi pi-pencil' },
    { label: 'รายงาน', icon: 'pi pi-print', command: () => this.toast('info', 'รายงาน') },
  ];

  panelMenuItems: MenuItem[] = [
    { label: 'ระบบการเงิน', icon: 'pi pi-dollar', expanded: true, items: [
      { label: 'รับชำระ',   icon: 'pi pi-arrow-down' },
      { label: 'จ่ายชำระ', icon: 'pi pi-arrow-up' },
    ]},
    { label: 'ระบบบุคคล', icon: 'pi pi-users', items: [
      { label: 'ข้อมูลพนักงาน', icon: 'pi pi-id-card' },
      { label: 'ลาหยุด',        icon: 'pi pi-calendar' },
    ]},
    { label: 'ตั้งค่าระบบ', icon: 'pi pi-cog' },
  ];

  contextMenuItems: MenuItem[] = [
    { label: 'แก้ไข',  icon: 'pi pi-pencil' },
    { label: 'คัดลอก', icon: 'pi pi-copy' },
    { separator: true },
    { label: 'ลบ',     icon: 'pi pi-trash', styleClass: 'text-red-500' },
  ];

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }
}
