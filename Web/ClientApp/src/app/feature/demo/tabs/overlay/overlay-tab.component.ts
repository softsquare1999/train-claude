import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { DialogModule } from 'primeng/dialog';
import { DrawerModule } from 'primeng/drawer';
import { PopoverModule } from 'primeng/popover';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-demo-overlay-tab',
  standalone: true,
  imports: [ButtonModule, MessageModule, DialogModule, DrawerModule, PopoverModule, TooltipModule, CardComponent],
  templateUrl: './overlay-tab.component.html',
})
export class DemoOverlayTabComponent {
  private readonly messageService = inject(MessageService);
  private readonly confirmService = inject(ConfirmationService);

  dialogVisible = false;
  drawerVisible = false;

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }

  showConfirm(): void {
    this.confirmService.confirm({
      message: 'กรุณายืนยันการลบข้อมูล !',
      header: 'ยืนยัน',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'ยืนยัน',
      rejectLabel: 'ยกเลิก',
      accept: () => this.toast('success', 'ลบแล้ว'),
    });
  }
}
