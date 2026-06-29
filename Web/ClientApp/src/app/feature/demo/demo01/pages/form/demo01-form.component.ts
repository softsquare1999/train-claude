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
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Observable, finalize, forkJoin, of, switchMap } from 'rxjs';
import { CanComponentDeactivate } from '@app/core/guard/unsaved-changes.guard';
import { AttachmentItem, ButtonActionDirective, CardComponent, DatePickerComponent, ExistingAttachment, FileAttachmentComponent, SelectComponent, TextareaComponent, TextboxComponent, ToggleSwitchComponent, ToolbarComponent, markTouchedAndScroll, PageHeaderComponent } from '@app/shared/components';
import { AttachmentService } from '@app/shared/services/attachment.service';
import { revealBlobInTab } from '@app/shared/utils/file.util';
import {
  DEMO01_SERVICE_TYPES,
  DEMO01_STATUSES,
  parseApiDate,
  toApiDate,
} from '../../models/demo01.model';
import { Demo01Service } from '../../services/demo01.service';

type FormMode = 'add' | 'edit';

const DEMO_TMP_OWNER = 'DEMO_TMP';

@Component({
  selector: 'app-demo01-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    CardComponent,
    ToolbarComponent,
    SelectComponent,
    TextboxComponent,
    TextareaComponent,
    DatePickerComponent,
    ToggleSwitchComponent,
    FileAttachmentComponent,
    ButtonActionDirective,
    PageHeaderComponent
],
  templateUrl: './demo01-form.component.html',
})
export class Demo01FormComponent implements OnInit, CanComponentDeactivate {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly demo01Service = inject(Demo01Service);
  private readonly attachmentService = inject(AttachmentService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly message = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);

  readonly mode = signal<FormMode>('add');
  readonly editingUuid = signal<string | null>(null);
  readonly saving = signal(false);
  readonly isReadonly = signal(false);

  // File standard for this page (mirrors the backend FileStorage config).
  readonly acceptedExtensions = ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx', '.xls', '.xlsx'];
  readonly maxFileSizeMb = 20;

  // Server attachment ids the user removed while editing — deleted on save.
  private readonly removedAttachmentIds = signal<number[]>([]);

  readonly serviceTypeOptions = DEMO01_SERVICE_TYPES.filter((o) => o.value !== null);
  readonly refRequestOptions = signal<{ label: string; value: string | null }[]>([]);
  readonly statusOptions = DEMO01_STATUSES.filter((o) => o.value !== null);

  readonly headerTitle = computed(() => {
    if (this.isReadonly()) return 'ดูรายละเอียดคำขอรับบริการ';
    return this.mode() === 'add' ? 'เพิ่มคำขอรับบริการ' : 'แก้ไขคำขอรับบริการ';
  });

  readonly saveLabel = 'บันทึก';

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
    attachment: [[] as AttachmentItem[]],
  });

  ngOnInit(): void {
    this.loadRefRequestOptions();
    this.loadDetailIfNeeded();
  }

  private loadRefRequestOptions(): void {
    this.demo01Service
      .combobox('requestno')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((items) => {
        this.refRequestOptions.set(
          items.map((i) => ({ label: i.text, value: String(i.value) })),
        );
      });
  }

  private loadDetailIfNeeded(): void {
    const state = history.state as { uuid?: string; view?: boolean };
    const uuid = state?.uuid ?? null;
    this.isReadonly.set(state?.view === true);

    if (!uuid) return;

    this.mode.set('edit');
    this.editingUuid.set(uuid);

    this.demo01Service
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
        this.loadAttachments(detail.id);
        if (this.isReadonly()) this.form.disable();
      });
  }

  // Load already-stored files for this record so they show in the attachment box.
  private loadAttachments(ownerId: number): void {
    this.attachmentService
      .list(DEMO_TMP_OWNER, ownerId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((files) => {
        const existing: ExistingAttachment[] = files.map((f) => ({
          id: f.id,
          name: f.originalFileName,
          size: f.fileSize,
          contentType: f.contentType,
        }));
        this.form.patchValue({ attachment: existing });
      });
  }

  onRemoveExisting(item: ExistingAttachment): void {
    this.removedAttachmentIds.update((ids) => [...ids, item.id]);
  }

  onDownloadExisting(item: ExistingAttachment): void {
    // Open the tab synchronously (within the click) to avoid popup blockers, then reveal the blob.
    const tab = window.open('', '_blank');
    this.attachmentService
      .download(item.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (blob) => revealBlobInTab(tab, blob),
        error: () => tab?.close(),
      });
  }

  save(): void {
    if (this.isReadonly()) return;
    if (!markTouchedAndScroll(this.form, this.host.nativeElement)) return;

    const v = this.form.getRawValue();
    const isEdit = this.mode() === 'edit';
    this.saving.set(true);

    this.demo01Service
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
        mode: isEdit ? 'update' : 'add',
      })
      // save returns the record's bigint id → use it as the attachment owner_id
      .pipe(
        switchMap((id) => this.syncAttachments(id)),
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.message.add({
            severity: 'success',
            summary: 'สำเร็จ',
            detail: isEdit ? 'อัปเดตข้อมูลแล้ว' : 'บันทึกข้อมูลแล้ว',
          });
          // Saved successfully — clear the dirty state so leaving doesn't prompt.
          this.form.markAsPristine();
          this.removedAttachmentIds.set([]);
          void this.router.navigate(['/demo/demo01']);
        },
        error: () => {
          this.message.add({
            severity: 'error',
            summary: 'ผิดพลาด',
            detail: 'บันทึกข้อมูลหรือไฟล์แนบไม่สำเร็จ กรุณาลองใหม่',
          });
        },
      });
  }

  // Upload newly-added files and delete removed server files for the saved record.
  private syncAttachments(ownerId: number): Observable<unknown> {
    const items = (this.form.getRawValue().attachment ?? []) as AttachmentItem[];
    const newFiles = items.filter((i): i is File => i instanceof File);
    const removedIds = this.removedAttachmentIds();

    const ops: Observable<unknown>[] = [
      ...newFiles.map((f) => this.attachmentService.upload(DEMO_TMP_OWNER, ownerId, f)),
      ...removedIds.map((id) => this.attachmentService.delete(id)),
    ];

    return ops.length ? forkJoin(ops) : of(null);
  }

  cancel(): void {
    void this.router.navigate(['/demo/demo01']);
  }

  /** True when the user has edited the form or changed attachments without saving. */
  private hasUnsavedChanges(): boolean {
    return this.form.dirty || this.removedAttachmentIds().length > 0;
  }

  
  canDeactivate(): boolean | Promise<boolean> {
    if (this.isReadonly() || !this.hasUnsavedChanges()) return true;

    return new Promise<boolean>((resolve) => {
      this.confirm.confirm({
        header: 'ออกจากหน้านี้?',
        message: 'คุณมีข้อมูลที่ยังไม่ได้บันทึก หากออกจากหน้านี้ข้อมูลที่กรอกจะไม่ถูกบันทึก',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'ยืนยัน',
        rejectLabel: 'ยกเลิก',
        acceptIcon: 'pi pi-check',
        rejectIcon: 'pi pi-times',
        accept: () => resolve(true),
        reject: () => resolve(false),
      });
    });
  }
}
