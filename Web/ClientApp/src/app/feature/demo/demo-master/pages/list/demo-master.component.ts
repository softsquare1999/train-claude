import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, ViewChild, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Subject, catchError, finalize, of, switchMap, timeout } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { MenuModule } from 'primeng/menu';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import {
  ButtonActionDirective,
  CardComponent,
  DatePickerComponent,
  ExistingAttachment,
  FileAttachmentComponent,
  NoDataComponent,
  PageHeaderComponent,
  SelectComponent,
  TableDefaultsDirective,
  TextboxComponent,
} from '@app/shared/components';
import { AttachmentService } from '@app/shared/services/attachment.service';
import { revealBlobInTab } from '@app/shared/utils/file.util';
import {
  DEMO_MASTER_FONT_PREVIEW_SAMPLE,
  DEMO_MASTER_SERVICE_TYPES,
  DEMO_MASTER_STATUSES,
  DemoMasterListParams,
  DemoMasterRow,
  DemoMasterSearchForm,
  toApiDate,
} from '../../models/demo-master.model';
import { DemoMasterService } from '../../services/demo-master.service';

const SORTABLE = new Set(['requestNo', 'serviceType', 'requestDate', 'active', 'requestStatus']);

// Attachment owner discriminator for this page (matches backend OwnerTypes.DemoTmp).
const DEMO_TMP_OWNER = 'DEMO_TMP';

@Component({
  selector: 'app-demo-master',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    ButtonModule,
    DialogModule,
    TableModule,
    MenuModule,
    ConfirmDialogModule,
    CardComponent,
    PageHeaderComponent,
    SelectComponent,
    DatePickerComponent,
    FileAttachmentComponent,
    TableDefaultsDirective,
    ButtonActionDirective,
    TextboxComponent,
    NoDataComponent,
  ],
  templateUrl: './demo-master.component.html',
})
export class DemoMasterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly demoMasterService = inject(DemoMasterService);
  private readonly attachmentService = inject(AttachmentService);
  private readonly message = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);
  private readonly loadRequest$ = new Subject<TableLazyLoadEvent>();

  @ViewChild('dt') private table?: Table;

  searchForm!: FormGroup;
  readonly tableData = signal<DemoMasterRow[]>([]);
  readonly totalRecords = signal(0);
  readonly loading = signal(false);
  readonly pageSize = 10;
  readonly tableColCount = 7;
  private lastEvent: TableLazyLoadEvent = { first: 0, rows: 10 };

  selectedRow?: DemoMasterRow;
  readonly rowMenuItems: MenuItem[] = [
    { label: 'ดูประวัติ', icon: 'pi pi-history', command: () => this.rowAction('ดูประวัติ') },
    { label: 'พิมพ์เอกสาร', icon: 'pi pi-print', command: () => this.rowAction('พิมพ์เอกสาร') },
    { label: 'ดาวน์โหลด', icon: 'pi pi-download', command: () => this.rowAction('ดาวน์โหลด') },
  ];

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES;
  readonly statusOptions = DEMO_MASTER_STATUSES;
  readonly refRequestOptions = signal<{ label: string; value: string | null }[]>([
    { label: 'ทั้งหมด', value: null },
  ]);

  // ── Attachment dialog (per row) — VIEW ONLY: list + open existing files (no upload/delete) ──
  attachDialogVisible = false;
  attachFiles: ExistingAttachment[] = [];

  ngOnInit(): void {
    this.buildForm();
    this.watchTableLoad();
    this.loadRefRequestOptions();
  }

  private watchTableLoad(): void {
    this.loadRequest$
      .pipe(
        switchMap((event) => {
          this.loading.set(true);
          return this.demoMasterService.list(this.toListParams(event)).pipe(
            timeout(15000),
            catchError(() => of({ rows: [], count: 0 })),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((res) => {
        this.tableData.set(res.rows);
        this.totalRecords.set(res.count);
      });
  }

  private loadRefRequestOptions(): void {
    this.demoMasterService
      .combobox('requestno')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((items) => {
        this.refRequestOptions.set([
          { label: 'ทั้งหมด', value: null },
          ...items.map((i) => ({ label: i.text, value: String(i.value) })),
        ]);
      });
  }

  buildForm(): void {
    this.searchForm = this.fb.group<DemoMasterSearchForm>({
      serviceType: null,
      requestDate: null,
      requestNo: '',
      refRequestNo: null,
      requestStatus: null,
      refNo: null,
      fontPreview: DEMO_MASTER_FONT_PREVIEW_SAMPLE,
    });
  }

  load(event: TableLazyLoadEvent): void {
    this.lastEvent = event;
    this.loadRequest$.next(event);
  }

  private toListParams(event: TableLazyLoadEvent): DemoMasterListParams {
    const first = event.first ?? 0;
    const rows = event.rows ?? this.pageSize;
    const page = Math.floor(first / rows);
    const criteria = this.searchForm.getRawValue() as DemoMasterSearchForm;

    const sortField = Array.isArray(event.sortField) ? event.sortField[0] : event.sortField;
    const sort = sortField && SORTABLE.has(sortField)
      ? `${sortField} ${event.sortOrder === -1 ? 'desc' : 'asc'}`
      : 'requestNo asc';

    return {
      page,
      size: rows,
      sort,
      serviceType: criteria.serviceType,
      requestNo: criteria.requestNo?.trim() || null,
      requestDate: toApiDate(criteria.requestDate),
      refRequestNo: criteria.refRequestNo,
      requestStatus: criteria.requestStatus,
      refNo: criteria.refNo,
    };
  }

  search(): void {
    if (this.table) this.table.first = 0;
    this.load({ ...this.lastEvent, first: 0 });
  }

  clear(): void {
    this.searchForm.reset({
      serviceType: null,
      requestDate: null,
      refRequestNo: null,
      requestStatus: null,
      fontPreview: DEMO_MASTER_FONT_PREVIEW_SAMPLE,
    });
    this.search();
  }

  addRow(): void {
    this.router.navigate(['/demo/master/form']);
  }

  exportExcel(): void {
    this.message.add({
      severity: 'info',
      summary: 'ส่งออก Excel',
      detail: `ส่งออก ${this.tableData().length} รายการ (demo)`,
      life: 3000,
    });
  }

  viewDetail(row: DemoMasterRow): void {
    this.router.navigate(['/demo/master/form'], { state: { uuid: row.uuid, view: true } });
  }

  editRow(row: DemoMasterRow): void {
    this.router.navigate(['/demo/master/form'], { state: { uuid: row.uuid } });
  }

  // ── Attachment dialog (read-only view) ──
  attachDocument(row: DemoMasterRow): void {
    this.attachFiles = [];
    this.attachDialogVisible = true;

    // Load already-stored files for this record (view only — manage them on the edit page).
    this.attachmentService
      .list(DEMO_TMP_OWNER, row.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((files) => {
        this.attachFiles = files.map((f) => ({
          id: f.id,
          name: f.originalFileName,
          size: f.fileSize,
          contentType: f.contentType,
        }));
      });
  }

  cancelAttachDocument(): void {
    this.attachDialogVisible = false;
  }

  onAttachDialogHide(): void {
    this.attachFiles = [];
  }

  onDownloadExisting(item: ExistingAttachment): void {
    const tab = window.open('', '_blank');
    this.attachmentService
      .download(item.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (blob) => revealBlobInTab(tab, blob),
        error: () => tab?.close(),
      });
  }

  rowAction(action: string): void {
    this.message.add({
      severity: 'info',
      summary: action,
      detail: this.selectedRow ? `${action} — ${this.selectedRow.requestNo}` : action,
      life: 3000,
    });
  }

  deleteRow(row: DemoMasterRow): void {
    this.confirm.confirm({
      header: 'ยืนยันการลบ',
      message: `ต้องการลบคำขอ "${row.requestNo}" ใช่หรือไม่?`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'ลบ',
      rejectLabel: 'ยกเลิก',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.demoMasterService
          .delete(row.uuid)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => {
            this.message.add({ severity: 'success', summary: 'สำเร็จ', detail: 'ลบข้อมูลแล้ว' });
            this.load(this.lastEvent);
          });
      },
    });
  }
}
