import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DrawerModule } from 'primeng/drawer';
import { PopoverModule } from 'primeng/popover';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ButtonActionDirective } from '../../../../shared/directives/button-action.directive';

@Component({
  selector: 'app-demo-overlay-tab',
  standalone: true,
  imports: [ButtonModule, DialogModule, DrawerModule, PopoverModule, TooltipModule, CardComponent, ButtonActionDirective],
  templateUrl: './overlay-tab.component.html',
})
export class DemoOverlayTabComponent {
  private readonly messageService = inject(MessageService);
  private readonly confirmService = inject(ConfirmationService);

  dialogVisible = false;
  drawerVisible = false;

  toast(severity: string, summary: string, detail?: string): void {
    this.messageService.add({ severity, summary, detail, life: 2000 });
  }

  showConfirm(): void {
    this.confirmService.confirm({
      message: 'กรุณายืนยันการลบข้อมูล !',
      header: 'ยืนยันการลบ',
      icon: 'pi pi-exclamation-triangle',
      // Buttons follow the central standard: cancel = red outline, confirm (delete) = solid red (destructive)
      rejectButtonProps: { label: 'ยกเลิก', severity: 'danger', outlined: true, icon: 'pi pi-times' },
      acceptButtonProps: { label: 'ยืนยัน', severity: 'danger', icon: 'pi pi-trash' },
      accept: () => this.toast('success', 'ลบแล้ว'),
    });
  }

  // Confirm before leaving a page with unsaved changes (same dialog used by the
  // unsaved-changes CanDeactivate guard on form pages).
  showLeaveConfirm(): void {
    this.confirmService.confirm({
      header: 'ออกจากหน้านี้?',
      message: 'คุณมีข้อมูลที่ยังไม่ได้บันทึก หากออกจากหน้านี้ข้อมูลที่กรอกจะไม่ถูกบันทึก',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'ยืนยัน',
      rejectLabel: 'ยกเลิก',
      acceptIcon: 'pi pi-check',
      rejectIcon: 'pi pi-times',
      accept: () => this.toast('success', 'ออกจากหน้าแล้ว'),
    });
  }
}
