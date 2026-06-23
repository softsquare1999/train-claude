import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { StepperModule } from 'primeng/stepper';
import { StepsModule } from 'primeng/steps';
import { ToolbarModule } from 'primeng/toolbar';
import { PanelModule } from 'primeng/panel';
import { FieldsetModule } from 'primeng/fieldset';
import { SplitterModule } from 'primeng/splitter';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputMaskModule } from 'primeng/inputmask';
import { TextareaModule } from 'primeng/textarea';
import { MessageService, MenuItem } from 'primeng/api';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-demo-panel-tab',
  standalone: true,
  imports: [
    FormsModule, AccordionModule, StepperModule, StepsModule, ToolbarModule, PanelModule,
    FieldsetModule, SplitterModule, ScrollPanelModule, ButtonModule, InputTextModule,
    InputMaskModule, TextareaModule, CardComponent,
  ],
  templateUrl: './panel-tab.component.html',
})
export class DemoPanelTabComponent {
  private readonly messageService = inject(MessageService);

  textValue = '';
  maskValue = '';

  stepsItems: MenuItem[] = [
    { label: 'ข้อมูลทั่วไป' },
    { label: 'แนบเอกสาร' },
    { label: 'ยืนยันข้อมูล' },
    { label: 'เสร็จสิ้น' },
  ];
  stepsActiveIndex = 0;

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }
}
