import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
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
  FileAttachmentComponent,
  InputNumberComponent,
  PageHeaderComponent,
  SelectComponent,
  TableDefaultsDirective,
  TextboxComponent,
} from '@app/shared/components';
import {
  DEMO_MASTER_FONT_PREVIEW_SAMPLE,
  DEMO_MASTER_SERVICE_TYPES,
  DEMO_MASTER_STATUSES,
  DemoMasterRow,
  DemoMasterSearchForm,
  toApiDate,
} from '../demo-master.interface';
import { DemoMasterService } from '../service/demo-master.service';

const SORTABLE = new Set(['requestNo', 'serviceType', 'requestDate', 'active', 'requestStatus']);

@Component({
  selector: 'app-demo-master',
  standalone: true,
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
    InputNumberComponent,
  ],
  templateUrl: './demo-master.component.html',
})
export class DemoMasterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly api = inject(DemoMasterService);
  private readonly message = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);

  @ViewChild('dt') private table?: Table;

  searchForm!: FormGroup;
  tableData: DemoMasterRow[] = [];
  totalRecords = 0;
  loading = false;
  readonly pageSize = 10;
  private lastEvent: TableLazyLoadEvent = { first: 0, rows: 10 };

  selectedRow?: DemoMasterRow;
  readonly rowMenuItems: MenuItem[] = [
    { label: 'ดูประวัติ', icon: 'pi pi-history', command: () => this.rowAction('ดูประวัติ') },
    { label: 'พิมพ์เอกสาร', icon: 'pi pi-print', command: () => this.rowAction('พิมพ์เอกสาร') },
    { label: 'ดาวน์โหลด', icon: 'pi pi-download', command: () => this.rowAction('ดาวน์โหลด') },
  ];

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES;
  readonly statusOptions = DEMO_MASTER_STATUSES;
  refRequestOptions: { label: string; value: string | null }[] = [{ label: 'ทั้งหมด', value: null }];

  attachDialogVisible = false;
  attachFiles: File[] = [];
  private attachTargetRow?: DemoMasterRow;
  private readonly rowAttachments = new Map<string, File[]>();

  ngOnInit(): void {
    this.buildForm();
    this.api.combobox('requestno').subscribe({
      next: (items) => {
        this.refRequestOptions = [
          { label: 'ทั้งหมด', value: null },
          ...items.map((i) => ({ label: i.text, value: String(i.value) })),
        ];
      },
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
    const first = event.first ?? 0;
    const rows = event.rows ?? this.pageSize;
    const page = Math.floor(first / rows);
    const criteria = this.searchForm.getRawValue() as DemoMasterSearchForm;

    const sortField = Array.isArray(event.sortField) ? event.sortField[0] : event.sortField;
    const sort = sortField && SORTABLE.has(sortField)
      ? `${sortField} ${event.sortOrder === -1 ? 'desc' : 'asc'}`
      : 'requestNo asc';

    this.loading = true;
    this.api
      .list({
        page,
        size: rows,
        sort,
        serviceType: criteria.serviceType,
        requestNo: criteria.requestNo?.trim() || null,
        requestDate: toApiDate(criteria.requestDate),
        refRequestNo: criteria.refRequestNo,
        requestStatus: criteria.requestStatus,
        refNo: criteria.refNo,
      })
      .subscribe({
        next: (res) => {
          this.tableData = res.rows;
          this.totalRecords = res.count;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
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
      detail: `ส่งออก ${this.tableData.length} รายการ (demo)`,
      life: 3000,
    });
  }

  viewDetail(row: DemoMasterRow): void {
    this.router.navigate(['/demo/master/form'], { queryParams: { uuid: row.uuid, view: '1' } });
  }

  editRow(row: DemoMasterRow): void {
    this.router.navigate(['/demo/master/form'], { queryParams: { uuid: row.uuid } });
  }

  attachDocument(row: DemoMasterRow): void {
    this.attachTargetRow = row;
    const existing = this.rowAttachments.get(row.requestNo) ?? [];
    this.attachFiles = [...existing];
    this.attachDialogVisible = true;
  }

  cancelAttachDocument(): void {
    this.attachDialogVisible = false;
  }

  confirmAttachDocument(): void {
    if (!this.attachTargetRow) return;

    this.rowAttachments.set(this.attachTargetRow.requestNo, [...this.attachFiles]);
    this.message.add({
      severity: 'success',
      summary: 'แนบเอกสาร',
      detail: `บันทึกเอกสาร ${this.attachFiles.length} ไฟล์ สำหรับคำขอ ${this.attachTargetRow.requestNo}`,
      life: 3000,
    });
    this.attachDialogVisible = false;
  }

  onAttachDialogHide(): void {
    this.attachFiles = [];
    this.attachTargetRow = undefined;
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
        this.api.delete(row.uuid).subscribe({
          next: () => {
            this.message.add({ severity: 'success', summary: 'สำเร็จ', detail: 'ลบข้อมูลแล้ว' });
            this.load(this.lastEvent);
          },
        });
      },
    });
  }
}
