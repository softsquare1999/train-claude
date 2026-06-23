import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { SpeedDialModule } from 'primeng/speeddial';
import { SplitButtonModule } from 'primeng/splitbutton';
import { MessageService, MenuItem } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-demo-action-buttons-tab',
  standalone: true,
  imports: [ButtonModule, DividerModule, SpeedDialModule, SplitButtonModule, CardComponent],
  templateUrl: './action-buttons-tab.component.html',
})
export class DemoActionButtonsTabComponent {
  private readonly messageService = inject(MessageService);

  speedDialItems: MenuItem[] = [
    { label: 'Add',    icon: 'pi pi-plus',    command: () => this.toast('success', 'เพิ่มแล้ว') },
    { label: 'Update', icon: 'pi pi-refresh', command: () => this.toast('info', 'อัพเดทแล้ว') },
    { label: 'Delete', icon: 'pi pi-trash',   command: () => this.toast('warn', 'ลบแล้ว') },
  ];

  splitItems: MenuItem[] = [
    { label: 'อัพเดท', icon: 'pi pi-refresh', command: () => this.toast('info', 'อัพเดท') },
    { label: 'ลบ',     icon: 'pi pi-trash',   command: () => this.toast('warn', 'ลบ') },
    { separator: true },
    { label: 'Export', icon: 'pi pi-file-export', command: () => this.toast('info', 'Export') },
  ];

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }
}
