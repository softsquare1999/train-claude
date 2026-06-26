import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs';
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
} from '../../models/demo-master.model';
import { DemoMasterService } from '../../services/demo-master.service';

type FormMode = 'add' | 'edit';

@Component({
  selector: 'app-demo-master-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  private readonly destroyRef = inject(DestroyRef);
  private readonly demoMasterService = inject(DemoMasterService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly message = inject(MessageService);

  readonly mode = signal<FormMode>('add');
  readonly editingUuid = signal<string | null>(null);
  readonly saving = signal(false);
  readonly isReadonly = signal(false);

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES.filter((o) => o.value !== null);
  readonly refRequestOptions = signal<{ label: string; value: string | null }[]>([]);
  readonly statusOptions = DEMO_MASTER_STATUSES.filter((o) => o.value !== null);

  readonly headerTitle = computed(() => {
    if (this.isReadonly()) return 'ดูรายละเอียดคำขอรับบริการ';
    return this.mode() === 'add' ? 'เพิ่มคำขอรับบริการ' : 'แก้ไขคำขอรับบริการ';
  });

  readonly saveLabel = computed(() => (this.mode() === 'add' ? 'บันทึก' : 'อัปเดต'));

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
    this.loadRefRequestOptions();
    this.loadDetailIfNeeded();
  }

  private loadRefRequestOptions(): void {
    this.demoMasterService
      .combobox('requestno')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((items) => {
        this.refRequestOptions.set(
          items.map((i) => ({ label: i.text, value: String(i.value) })),
        );
      });
  }

  private loadDetailIfNeeded(): void {
    const uuid = this.route.snapshot.queryParamMap.get('uuid');
    this.isReadonly.set(this.route.snapshot.queryParamMap.get('view') === '1');

    if (!uuid) return;

    this.mode.set('edit');
    this.editingUuid.set(uuid);

    this.demoMasterService
      .getByUuid(uuid)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((detail) => {
        this.form.patchValue({
          titleTh: detail.titleTh,
          titleEn: detail.titleEn ?? '',
          serviceType: detail.serviceType,
          requestNo: detail.requestNo,
          requestDate: parseApiDate(detail.requestDate),
          refRequestNo: detail.refRequestNo,
          requestStatus: detail.requestStatus,
          active: detail.active,
          detail: detail.detail ?? '',
        });
        if (this.isReadonly()) this.form.disable();
      });
  }

  save(): void {
    if (this.isReadonly()) return;
    if (!markTouchedAndScroll(this.form, this.host.nativeElement)) return;

    const v = this.form.getRawValue();
    this.saving.set(true);

    this.demoMasterService
      .save({
        uuid: this.editingUuid() ?? undefined,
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
        mode: this.mode() === 'edit' ? 'update' : 'add',
      })
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.message.add({
            severity: 'success',
            summary: 'สำเร็จ',
            detail: this.mode() === 'edit' ? 'อัปเดตข้อมูลแล้ว' : 'บันทึกข้อมูลแล้ว',
          });
          void this.router.navigate(['/demo/master']);
        },
      });
  }

  cancel(): void {
    void this.router.navigate(['/demo/master']);
  }
}