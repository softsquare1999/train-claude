import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { MenuModule } from 'primeng/menu';
import { MenuItem, MessageService } from 'primeng/api';


import {
  CardComponent,
  DatePickerComponent,
  FileAttachmentComponent,
  PageHeaderComponent,
  SelectComponent,
  TableDefaultsDirective,
  ButtonActionDirective,
  TextboxComponent,
  InputNumberComponent,
  TextareaComponent
} from '../../../shared/components';
import {
  DEMO_MASTER_FONT_PREVIEW_SAMPLE,
  DEMO_MASTER_MOCK_ROWS,
  DEMO_MASTER_REF_REQUESTS,
  DEMO_MASTER_SERVICE_TYPES,
  DEMO_MASTER_STATUSES,
  DemoMasterRow,
  DemoMasterSearchForm,
} from './demo-master.interface';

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
    CardComponent,
    PageHeaderComponent,
    SelectComponent,
    DatePickerComponent,
    FileAttachmentComponent,
    TableDefaultsDirective,
    ButtonActionDirective,
    TextboxComponent,
    InputNumberComponent,
    TextareaComponent

  ],
  templateUrl: './demo-master.component.html',
})
export class DemoMasterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly messageService = inject(MessageService, { optional: true });

  searchForm!: FormGroup;
  tableData: DemoMasterRow[] = [];

  selectedRow?: DemoMasterRow;
  readonly rowMenuItems: MenuItem[] = [
    { label: 'ดูประวัติ', icon: 'pi pi-history', command: () => this.rowAction('ดูประวัติ') },
    { label: 'พิมพ์เอกสาร', icon: 'pi pi-print', command: () => this.rowAction('พิมพ์เอกสาร') },
    { label: 'ดาวน์โหลด', icon: 'pi pi-download', command: () => this.rowAction('ดาวน์โหลด') },
  ];

  readonly serviceTypeOptions = DEMO_MASTER_SERVICE_TYPES;
  readonly refRequestOptions = DEMO_MASTER_REF_REQUESTS;
  readonly statusOptions = DEMO_MASTER_STATUSES;

  attachDialogVisible = false;
  attachFiles: File[] = [];

  private allRows = DEMO_MASTER_MOCK_ROWS;
  private attachTargetRow?: DemoMasterRow;
  private readonly rowAttachments = new Map<string, File[]>();

  ngOnInit(): void {
    try {
      this.buildForm();
      this.tableData = [...this.allRows];
    } catch (error) {
      console.error('DemoMasterComponent.ngOnInit failed', error);
    }
  }

  buildForm(): void {
    try {
      this.searchForm = this.fb.group<DemoMasterSearchForm>({
        serviceType: null,
        requestDate: null,
        requestNo: '',
        refRequestNo: null,
        requestStatus: null,
        refNo: null,
        fontPreview: DEMO_MASTER_FONT_PREVIEW_SAMPLE,
      });
    } catch (error) {
      console.error('DemoMasterComponent.buildForm failed', error);
      throw error;
    }
  }

  search(): void {
    try {
      const criteria = this.searchForm.getRawValue() as DemoMasterSearchForm;
      this.tableData = this.allRows.filter((row) => this.matchesCriteria(row, criteria));
      if (this.tableData.length === 0) {
        this.messageService?.add({
          severity: 'warn',
          summary: 'ไม่พบข้อมูล',
          detail: 'ไม่พบข้อมูลตามเงื่อนไขที่ค้นหา',
          life: 3000,
        });
      }
    } catch (error) {
      console.error('DemoMasterComponent.search failed', error);
    }
  }

  clear(): void {
    try {
      this.searchForm.reset({
        serviceType: null,
        requestDate: null,
        refRequestNo: null,
        requestStatus: null,
        fontPreview: DEMO_MASTER_FONT_PREVIEW_SAMPLE,
      });
      this.tableData = [...this.allRows];
    } catch (error) {
      console.error('DemoMasterComponent.clear failed', error);
    }
  }

  addRow(): void {
    try {
      this.messageService?.add({
        severity: 'success',
        summary: 'เพิ่ม',
        detail: 'เปิดหน้าสร้างคำขอรับบริการ (demo)',
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.addRow failed', error);
    }
  }

  exportExcel(): void {
    try {
      this.messageService?.add({
        severity: 'info',
        summary: 'ส่งออก Excel',
        detail: `ส่งออก ${this.tableData.length} รายการ (demo)`,
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.exportExcel failed', error);
    }
  }

  viewDetail(row: DemoMasterRow): void {
    try {
      this.messageService?.add({
        severity: 'info',
        summary: row.requestNo,
        detail: `${row.serviceType} — ${row.statusLabel}`,
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.viewDetail failed', error);
    }
  }

  editRow(row: DemoMasterRow): void {
    try {
      this.messageService?.add({
        severity: 'info',
        summary: 'แก้ไข',
        detail: `แก้ไขคำขอ ${row.requestNo}`,
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.editRow failed', error);
    }
  }

  attachDocument(row: DemoMasterRow): void {
    try {
      this.attachTargetRow = row;
      const existing = this.rowAttachments.get(row.requestNo) ?? [];
      this.attachFiles = [...existing];
      this.attachDialogVisible = true;
    } catch (error) {
      console.error('DemoMasterComponent.attachDocument failed', error);
    }
  }

  cancelAttachDocument(): void {
    try {
      this.attachDialogVisible = false;
    } catch (error) {
      console.error('DemoMasterComponent.cancelAttachDocument failed', error);
    }
  }

  confirmAttachDocument(): void {
    try {
      if (!this.attachTargetRow) {
        return;
      }
      this.rowAttachments.set(this.attachTargetRow.requestNo, [...this.attachFiles]);
      this.messageService?.add({
        severity: 'success',
        summary: 'แนบเอกสาร',
        detail: `บันทึกเอกสาร ${this.attachFiles.length} ไฟล์ สำหรับคำขอ ${this.attachTargetRow.requestNo}`,
        life: 3000,
      });
      this.attachDialogVisible = false;
    } catch (error) {
      console.error('DemoMasterComponent.confirmAttachDocument failed', error);
    }
  }

  onAttachDialogHide(): void {
    try {
      this.attachFiles = [];
      this.attachTargetRow = undefined;
    } catch (error) {
      console.error('DemoMasterComponent.onAttachDialogHide failed', error);
    }
  }

  rowAction(action: string): void {
    try {
      this.messageService?.add({
        severity: 'info',
        summary: action,
        detail: this.selectedRow ? `${action} — ${this.selectedRow.requestNo}` : action,
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.rowAction failed', error);
    }
  }

  deleteRow(row: DemoMasterRow): void {
    try {
      this.tableData = this.tableData.filter((r) => r.requestNo !== row.requestNo);
      this.messageService?.add({
        severity: 'success',
        summary: 'ลบข้อมูล',
        detail: `ลบคำขอ ${row.requestNo} แล้ว`,
        life: 3000,
      });
    } catch (error) {
      console.error('DemoMasterComponent.deleteRow failed', error);
    }
  }

  private matchesCriteria(row: DemoMasterRow, criteria: DemoMasterSearchForm): boolean {
    try {
      if (criteria.refRequestNo && row.requestNo !== criteria.refRequestNo) {
        return false;
      }
      if (criteria.requestStatus && row.requestStatus !== criteria.requestStatus) {
        return false;
      }
      if (criteria.serviceType) {
        const typeLabel = this.serviceTypeOptions.find((o) => o.value === criteria.serviceType)?.label;
        if (typeLabel && row.serviceType !== typeLabel) {
          return false;
        }
      }
      if (criteria.requestDate) {
        const formatted = this.formatDate(criteria.requestDate);
        if (row.requestDate !== formatted) {
          return false;
        }
      }
      return true;
    } catch (error) {
      console.error('DemoMasterComponent.matchesCriteria failed', error);
      return false;
    }
  }

  private formatDate(value: Date): string {
    try {
      const day = String(value.getDate()).padStart(2, '0');
      const month = String(value.getMonth() + 1).padStart(2, '0');
      const year = value.getFullYear();
      return `${day}/${month}/${year}`;
    } catch (error) {
      console.error('DemoMasterComponent.formatDate failed', error);
      return '';
    }
  }
}
