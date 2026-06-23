import { Component, Input, ViewChild, ElementRef, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { MessageService, ConfirmationService } from 'primeng/api';

interface AttachItem { no: number; name: string; file: File; }

/**
 * app-file-attachment — กล่องแนบไฟล์ (drag-drop + ตารางรายการไฟล์ + ตรวจสอบเงื่อนไข)
 *
 * - ControlValueAccessor: ค่าเป็น File[] ผูกกับ formControlName / [(ngModel)] ได้
 * - ตรวจ: ชนิดไฟล์ (acceptedExtensions), ขนาดต่อไฟล์ (maxFileSizeMb), ความยาวชื่อไฟล์ (maxFileNameLength)
 * - แจ้ง error ที่ผิดเงื่อนไขผ่าน PrimeNG toast
 */
@Component({
  selector: 'app-file-attachment',
  standalone: true,
  imports: [NgClass, TableModule, ButtonModule],
  host: { class: 'block' },
  template: `
    <div class="bg-white border border-[#dce4ea] rounded-lg overflow-hidden">
      <div class="flex items-center justify-between gap-sm px-5 py-4 text-[17px] font-extrabold text-[#1f2d52] border-b border-[#eef1f4]">
        <span>{{ title }}</span>
        @if (collapsible) {
          <button type="button"
            class="border-0 bg-transparent text-[#1f2d52] cursor-pointer text-lg leading-none p-1 hover:text-primary"
            (click)="collapsed = !collapsed" [title]="collapsed ? 'ขยาย' : 'ย่อ'">
            <i [class]="collapsed ? 'pi pi-plus' : 'pi pi-minus'"></i>
          </button>
        }
      </div>

      @if (!collapsed) {
        <div class="px-5 py-[18px]">
          <!-- info / เงื่อนไข -->
          <div class="flex items-center gap-3 px-4 py-3 mb-4 bg-[#eef4f8] border border-[#dbe6ef] rounded-md text-[#c1122f] font-bold text-sm">
            <i class="pi pi-image text-xl shrink-0"></i>
            <span>{{ infoText }}</span>
          </div>

          <!-- dropzone -->
          <div
            class="flex flex-col items-center justify-center gap-3.5 min-h-[220px] border border-[#dce4ea] rounded-lg text-center text-[#6b7785] cursor-pointer transition-colors hover:bg-[#f8fafc]"
            [ngClass]="{ 'border-primary bg-[#eef4fb]': isDragging, 'opacity-60 pointer-events-none': isDisabled }"
            (click)="fileInput.click()"
            (dragover)="onDragOver($event)"
            (dragleave)="onDragLeave($event)"
            (drop)="onDrop($event)">
            <div class="flex items-center justify-center w-[100px] h-[100px] rounded-full border-2 border-[#c7d2dd] text-3xl text-[#8a97a6]">
              <i class="pi pi-cloud-upload"></i>
            </div>
            <div>ลากและวางไฟล์ที่นี่เพื่ออัปโหลด</div>
            <input #fileInput type="file" hidden [accept]="accept" [multiple]="multiple"
              [disabled]="isDisabled" (change)="onFileInputChange($event)" />
          </div>

          <!-- ตารางรายการไฟล์ -->
          @if (items.length) {
            <p-table [value]="items" [paginator]="true" [rows]="rows"
              [rowsPerPageOptions]="[5,10,20]" [showCurrentPageReport]="true"
              currentPageReportTemplate="แสดง {first} ถึง {last} จาก {totalRecords} รายการ"
              styleClass="p-datatable-sm mt-4">
              <ng-template pTemplate="header">
                <tr>
                  <th pSortableColumn="no" class="w-[90px] text-center">ลำดับ <p-sortIcon field="no" /></th>
                  <th pSortableColumn="name" class="text-start">ชื่อเอกสาร <p-sortIcon field="name" /></th>
                  <th class="w-[80px] text-center">ลบ</th>
                </tr>
              </ng-template>
              <ng-template pTemplate="body" let-row>
                <tr>
                  <td class="text-center">{{ row.no }}</td>
                  <td class="text-start"><span class="text-primary font-bold cursor-pointer break-all hover:underline" (click)="download(row.file)">{{ row.name }}</span></td>
                  <td class="text-center">
                    <p-button icon="pi pi-trash" severity="danger" [text]="true" [disabled]="isDisabled"
                      (onClick)="removeFile(row.file)" />
                  </td>
                </tr>
              </ng-template>
            </p-table>
          }
        </div>
      }
    </div>
  `,
})
export class FileAttachmentComponent implements ControlValueAccessor {
  @Input() title = 'แนบเอกสารประกอบ';
  /** ขนาดสูงสุดต่อไฟล์ (MB) */
  @Input() maxFileSizeMb = 100;
  /** นามสกุลที่อนุญาต */
  @Input() acceptedExtensions: string[] = ['.pdf', '.xlsx', '.docx'];
  /** ความยาวชื่อไฟล์สูงสุด (ตัวอักษร) */
  @Input() maxFileNameLength = 50;
  /** แนบได้หลายไฟล์ */
  @Input() multiple = true;
  /** มีปุ่มย่อ/ขยาย */
  @Input() collapsible = true;
  /** จำนวนแถวต่อหน้าในตาราง */
  @Input() rows = 5;
  /** ข้อความเงื่อนไข (ปล่อยว่าง = สร้างอัตโนมัติจาก input) */
  @Input() set infoMessage(v: string) { this._infoMessage = v; }

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  private readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly messageService = inject(MessageService, { optional: true });
  private readonly confirmService = inject(ConfirmationService, { optional: true });

  value: File[] = [];
  items: AttachItem[] = [];      // view-model สำหรับตาราง (sort ได้จริงทั้ง no/name)
  isDisabled = false;
  isDragging = false;
  collapsed = false;
  private _infoMessage = '';

  private _onChange: (v: File[]) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  get accept(): string { return this.acceptedExtensions.join(','); }

  get infoText(): string {
    if (this._infoMessage) return this._infoMessage;
    const exts = this.acceptedExtensions.join(', ');
    return `ระบบสามารถรับไฟล์แนบได้ขนาดสูงสุด ${this.maxFileSizeMb} MB และแนบได้เฉพาะไฟล์ที่เป็น ${exts} เท่านั้น `
      + `โดยชื่อไฟล์แต่ละไฟล์ต้องมีความยาวไม่เกิน ${this.maxFileNameLength} ตัวอักษร`;
  }

  // ── drag & drop ──
  onDragOver(e: DragEvent): void {
    e.preventDefault();
    if (!this.isDisabled) this.isDragging = true;
  }
  onDragLeave(e: DragEvent): void {
    e.preventDefault();
    this.isDragging = false;
  }
  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.isDragging = false;
    if (this.isDisabled) return;
    if (e.dataTransfer?.files?.length) this.addFiles(e.dataTransfer.files);
  }

  onFileInputChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) this.addFiles(input.files);
    input.value = ''; // เคลียร์เพื่อให้เลือกไฟล์เดิมซ้ำได้
  }

  private addFiles(list: FileList): void {
    const incoming = Array.from(list);
    const accepted: File[] = [];

    for (const file of incoming) {
      const ext = '.' + (file.name.split('.').pop() ?? '').toLowerCase();
      if (!this.acceptedExtensions.map(x => x.toLowerCase()).includes(ext)) {
        this.error(`ไฟล์ "${file.name}" ไม่ใช่ชนิดที่อนุญาต (${this.acceptedExtensions.join(', ')})`);
        continue;
      }
      if (file.size > this.maxFileSizeMb * 1024 * 1024) {
        this.error(`ไฟล์ "${file.name}" มีขนาดเกิน ${this.maxFileSizeMb} MB`);
        continue;
      }
      if (file.name.length > this.maxFileNameLength) {
        this.error(`ชื่อไฟล์ "${file.name}" ยาวเกิน ${this.maxFileNameLength} ตัวอักษร`);
        continue;
      }
      if (this.value.some(f => f.name === file.name && f.size === file.size)) {
        this.error(`ไฟล์ "${file.name}" ถูกแนบไว้แล้ว`);
        continue;
      }
      accepted.push(file);
    }

    if (accepted.length) {
      this.value = this.multiple ? [...this.value, ...accepted] : accepted.slice(0, 1);
      this.emit();
    }
  }

  removeFile(file: File): void {
    if (!this.confirmService) { this.doRemove(file); return; }
    this.confirmService.confirm({
      message: `ต้องการลบไฟล์ "${file.name}" ใช่หรือไม่?`,
      header: 'ยืนยันการลบ',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'ลบ',
      rejectLabel: 'ยกเลิก',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.doRemove(file),
    });
  }

  private doRemove(file: File): void {
    this.value = this.value.filter(f => f !== file);
    this.emit();
    this.messageService?.add({ severity: 'success', summary: 'ลบไฟล์แล้ว', detail: file.name, life: 2000 });
  }

  download(file: File): void {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  }

  private emit(): void {
    this.syncItems();
    this._onChange(this.value);
    this._onTouched();
  }

  private syncItems(): void {
    this.items = this.value.map((file, i) => ({ no: i + 1, name: file.name, file }));
  }

  private error(detail: string): void {
    this.messageService?.add({ severity: 'error', summary: 'แนบไฟล์ไม่สำเร็จ', detail, life: 4000 });
  }

  // ── CVA ──
  writeValue(val: File[]): void                   { this.value = val ?? []; this.syncItems(); }
  registerOnChange(fn: (v: File[]) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; }
}
