import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ToolbarModule } from 'primeng/toolbar';
import { PanelModule } from 'primeng/panel';
import { FieldsetModule } from 'primeng/fieldset';
import { SplitterModule } from 'primeng/splitter';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputMaskModule } from 'primeng/inputmask';
import { TextareaModule } from 'primeng/textarea';
import { MessageService } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { StepIndicatorComponent, StepItem } from '../../../../shared/components/step-indicator/step-indicator.component';



@Component({
  selector: 'app-demo-panel-tab',
  standalone: true,
  imports: [
    FormsModule, AccordionModule, ToolbarModule, PanelModule,
    FieldsetModule, SplitterModule, ScrollPanelModule, ButtonModule, InputTextModule,
    InputMaskModule, TextareaModule, CardComponent, StepIndicatorComponent,
  ],
  templateUrl: './panel-tab.component.html',
})

export class DemoPanelTabComponent {

  private readonly messageService = inject(MessageService);
  textValue = '';
  maskValue = '';
  stepperActiveIndex = 0;
  stepperSteps: StepItem[] = [
    { label: 'ข้อมูลทั่วไป' },
    { label: 'เอกสาร' },
    { label: 'ยืนยัน' },

  ];
  linearWizardActiveIndex = 1;

  /** Shared active index for number + icon variant demos */
  sharedDemoActiveIndex = 1;

  nonLinearActiveIndex = 3;
  nonLinearSteps: StepItem[] = [
    { label: 'ข้อมูลทั่วไป', icon: 'pi pi-user', bulletContent: 'icon' },
    { label: 'แนบเอกสาร', bulletContent: 'none' },
    { label: 'ยืนยันข้อมูล' },
    { label: 'เสร็จสิ้น', icon: 'pi pi-flag', bulletContent: 'icon' },
  ];



  numberSteps: StepItem[] = [
    { label: 'ข้อมูลทั่วไป' },
    { label: 'แนบเอกสาร' },
    { label: 'ยืนยันข้อมูล' },
    { label: 'เสร็จสิ้น' },

  ];



  iconSteps: StepItem[] = [
    { label: 'ข้อมูลผู้เช่า', icon: 'pi pi-user' },
    { label: 'แนบเอกสาร', icon: 'pi pi-file' },
    { label: 'ตรวจสอบ', icon: 'pi pi-search' },
    { label: 'เสร็จสิ้น', icon: 'pi pi-flag' },

  ];



  statusSteps: StepItem[] = [
    { label: 'ส่งคำขอ', status: 'done' },
    { label: 'ชำระเงิน', status: 'error' },
    { label: 'กำลังตรวจสอบ', status: 'active' },
    { label: 'เสร็จสิ้น', status: 'pending' },

  ];

  goToNextSharedDemoStep(): void {
    if (this.sharedDemoActiveIndex < this.numberSteps.length - 1) this.sharedDemoActiveIndex++;

  }

  goToPreviousSharedDemoStep(): void {
    if (this.sharedDemoActiveIndex > 0) this.sharedDemoActiveIndex--;

  }

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }
}