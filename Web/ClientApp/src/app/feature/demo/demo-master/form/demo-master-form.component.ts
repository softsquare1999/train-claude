import { Component, inject, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';

import {
  CardComponent,
  PageHeaderComponent,
  ToolbarComponent,
  SelectComponent,
  TextboxComponent,
  TextareaComponent,
  DatePickerComponent,
  ToggleSwitchComponent,
  FileAttachmentComponent,
  ButtonActionDirective,
  markTouchedAndScroll,
} from '../../../../shared/components';
import {
  DEMO_MASTER_SERVICE_TYPES,
  DEMO_MASTER_REF_REQUESTS,
  DEMO_MASTER_STATUSES,
} from '../demo-master.interface';

type FormMode = 'add' | 'edit';

@Component({
  selector: 'app-demo-master-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    CardComponent,
    PageHeaderComponent,
    ToolbarComponent,
    SelectComponent,
    TextboxComponent,
    TextareaComponent,
    DatePickerComponent,
    ToggleSwitchComponent,
    FileAttachmentComponent,
    ButtonActionDirective,
  ],
  templateUrl: './demo-master-form.component.html',
})
export class DemoMasterFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly messageService = inject(MessageService, { optional: true });

  mode: FormMode = 'add';

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES.filter((o) => o.value !== null);
  readonly refRequestOptions = DEMO_MASTER_REF_REQUESTS.filter((o) => o.value !== null);
  readonly statusOptions = DEMO_MASTER_STATUSES.filter((o) => o.value !== null);

  form: FormGroup = this.fb.group({
    titleTh: ['', Validators.required],
    titleEn: [''],
    serviceType: [null as string | null, Validators.required],
    requestNo: [{ value: '', disabled: true }],
    requestDate: [null as Date | null, Validators.required],
    refRequestNo: [null as string | null],
    requestStatus: ['PENDING' as string | null, Validators.required],
    active: [true],
    detail: [''],
    attachment: [[] as File[], Validators.required],
  });

  get headerTitle(): string {
    return this.mode === 'add' ? 'เพิ่มคำขอรับบริการ' : 'แก้ไขคำขอรับบริการ';
  }

  get saveLabel(): string {
    return this.mode === 'add' ? 'บันทึก' : 'อัปเดต';
  }

  save(): void {
    try {
      if (!markTouchedAndScroll(this.form, this.host.nativeElement)) return;

      if (this.mode === 'add') {
        const no = this.generateRequestNo();
        this.form.get('requestNo')?.setValue(no);
        this.mode = 'edit';
        this.toast('success', 'บันทึกข้อมูลแล้ว', `สร้างคำขอ ${no} เรียบร้อย`);
      } else {
        this.toast('success', 'อัปเดตข้อมูลแล้ว', this.form.getRawValue().requestNo);
      }
    } catch (error) {
      console.error('DemoMasterFormComponent.save failed', error);
    }
  }

  cancel(): void {
    this.router.navigate(['/demo/master']);
  }

  private generateRequestNo(): string {
    const year = new Date().getFullYear();
    const seq = String(Math.floor(Math.random() * 900) + 100);
    return `SR-${year}-${seq}`;
  }

  private toast(severity: string, summary: string, detail?: string): void {
    this.messageService?.add({ severity, summary, detail, life: 2500 });
  }
}
