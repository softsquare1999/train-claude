import { Component, OnInit, inject, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import {
  ButtonActionDirective,
  CardComponent,
  DatePickerComponent,
  FileAttachmentComponent,
  PageHeaderComponent,
  SelectComponent,
  TextareaComponent,
  TextboxComponent,
  ToggleSwitchComponent,
  ToolbarComponent,
  markTouchedAndScroll,
} from '@app/shared/components';
import {
  DEMO_MASTER_SERVICE_TYPES,
  DEMO_MASTER_STATUSES,
  parseApiDate,
  toApiDate,
} from '../demo-master.interface';
import { DemoMasterService } from '../service/demo-master.service';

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
export class DemoMasterFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly sv = inject(DemoMasterService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly message = inject(MessageService);

  mode: FormMode = 'add';
  editingUuid: string | null = null;
  saving = false;
  readonly = false;

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES.filter((o) => o.value !== null);
  refRequestOptions: { label: string; value: string | null }[] = [];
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
    attachment: [[] as File[]],
  });

  ngOnInit(): void {
    this.sv.combobox('requestno').subscribe({
      next: (items) => {
        this.refRequestOptions = items.map((i) => ({
          label: i.text,
          value: String(i.value),
        }));
      },
    });

    const uuid = this.route.snapshot.queryParamMap.get('uuid');
    this.readonly = this.route.snapshot.queryParamMap.get('view') === '1';

    if (uuid) {
      this.mode = 'edit';
      this.editingUuid = uuid;
      this.sv.getByUuid(uuid).subscribe({
        next: (d) => {
          this.form.patchValue({
            titleTh: d.titleTh,
            titleEn: d.titleEn ?? '',
            serviceType: d.serviceType,
            requestNo: d.requestNo,
            requestDate: parseApiDate(d.requestDate),
            refRequestNo: d.refRequestNo,
            requestStatus: d.requestStatus,
            active: d.active,
            detail: d.detail ?? '',
          });
          if (this.readonly) this.form.disable();
        },
      });
    }
  }

  get headerTitle(): string {
    if (this.readonly) return 'ดูรายละเอียดคำขอรับบริการ';
    return this.mode === 'add' ? 'เพิ่มคำขอรับบริการ' : 'แก้ไขคำขอรับบริการ';
  }

  get saveLabel(): string {
    return this.mode === 'add' ? 'บันทึก' : 'อัปเดต';
  }

  save(): void {
    if (this.readonly) return;
    if (!markTouchedAndScroll(this.form, this.host.nativeElement)) return;

    const v = this.form.getRawValue();
    console.log('Form values Save:', v);
    this.saving = true;
    this.sv
      .save({
        uuid: this.editingUuid ?? undefined,
        requestNo: v.requestNo || null,
        titleTh: v.titleTh,
        titleEn: v.titleEn?.trim() ? v.titleEn.trim() : null,
        serviceType: v.serviceType,
        requestDate: toApiDate(v.requestDate),
        refRequestNo: v.refRequestNo,
        requestStatus: v.requestStatus,
        detail: v.detail?.trim() ? v.detail.trim() : null,
        refNo: null,
        active: !!v.active,
        mode: this.mode === 'edit' ? 'update' : 'add',
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.message.add({
            severity: 'success',
            summary: 'สำเร็จ',
            detail: this.mode === 'edit' ? 'อัปเดตข้อมูลแล้ว' : 'บันทึกข้อมูลแล้ว',
          });
          this.router.navigate(['/demo/master']);
        },
        error: () => {
          this.saving = false;
        },
      });
  }

  cancel(): void {
    this.router.navigate(['/demo/master']);
  }
}
