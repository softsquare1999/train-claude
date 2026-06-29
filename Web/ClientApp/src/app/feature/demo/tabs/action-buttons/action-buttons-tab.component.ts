import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { SpeedDialModule } from 'primeng/speeddial';
import { SplitButtonModule } from 'primeng/splitbutton';
import { MenuItem } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { AlertService } from '@app/shared/services/alert.service';

@Component({
  selector: 'app-demo-action-buttons-tab',
  standalone: true,
  imports: [ButtonModule, DividerModule, SpeedDialModule, SplitButtonModule, CardComponent],
  templateUrl: './action-buttons-tab.component.html',
})
export class DemoActionButtonsTabComponent {
  private readonly alert = inject(AlertService);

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

  toast(severity: 'success' | 'info' | 'warn', summary: string): void {
    if (severity === 'success') this.alert.success(summary);
    else if (severity === 'warn') this.alert.warning(summary);
    else this.alert.info(summary);
  }
}
