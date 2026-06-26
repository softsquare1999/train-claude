import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, ViewChild, ElementRef, inject, DoCheck } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { MessageService, ConfirmationService } from 'primeng/api';

interface AttachItem { no: number; name: string; file: File; }

/**
 * app-file-attachment — file attachment box (drag-drop + file list table + validation)
 *
 * - ControlValueAccessor: value is File[], bindable via formControlName / [(ngModel)]
 * - Validates: file type (acceptedExtensions), per-file size (maxFileSizeMb), file name length (maxFileNameLength)
 * - Reports validation errors via PrimeNG toast
 */
@Component({
  selector: 'app-file-attachment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, TableModule, ButtonModule],
  host: { class: 'block' },
  styles: [`
    .file-attach {
      background: #fff;
      border: 1px solid #dce4ea;
      border-radius: 5px;
      box-shadow: 0 2px 7px rgba(0, 0, 0, .05);
      padding: 14px 16px;
      transition: padding var(--card-collapse-duration, 280ms) ease;
    }
    .file-attach--collapsed {
      padding-top: 10px;
      padding-bottom: 10px;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 15px;
      font-weight: 800;
      line-height: 1.25;
      margin-bottom: 14px;
      color: var(--dad-primary, #003878);
      transition: margin-bottom var(--card-collapse-duration, 280ms) ease;
    }
    .section-title--collapsed { margin-bottom: 0; }
    .section-title__text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .section-title__toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      background: transparent;
      color: var(--dad-primary, #003878);
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
      width: 24px;
      height: 24px;
      margin-left: 2px;
      padding: 0;
      flex-shrink: 0;
    }
    .section-title__toggle:hover { color: #002255; }
    .section-title__toggle i {
      font-size: 14px;
      transition: transform var(--card-collapse-duration, 280ms) ease;
    }
    .section-title__toggle i.is-collapsed { transform: rotate(-90deg); }
    .card__body-wrap {
      display: grid;
      grid-template-rows: 1fr;
      grid-template-columns: minmax(0, 1fr);
      transition: grid-template-rows var(--card-collapse-duration, 280ms) ease;
    }
    .card__body-wrap--collapsed { grid-template-rows: 0fr; }
    .card__body-wrap--static { display: block; }
    .card__body-inner {
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }
    .card__body-wrap:not(.card__body-wrap--collapsed) .card__body-inner {
      overflow: visible;
    }
  `],
  template: `
    <div
      class="file-attach"
      [class.file-attach--collapsed]="collapsible && collapsed"
      [style.--card-collapse-duration.ms]="280">
      <div class="section-title" [class.section-title--collapsed]="collapsible && collapsed">
        <span class="section-title__text">
          {{ title }}@if (_isRequired) {<span class="text-[#ff2f4f] font-bold"> *</span>}
          @if (collapsible) {
            <button
              type="button"
              class="section-title__toggle"
              (click)="toggleCollapsed()"
              [attr.aria-expanded]="!collapsed"
              [title]="collapsed ? 'ขยาย' : 'ย่อ'">
              <i class="pi pi-chevron-down" [class.is-collapsed]="collapsed" aria-hidden="true"></i>
            </button>
          }
        </span>
      </div>

      <div
        class="card__body-wrap"
        [class.card__body-wrap--collapsed]="collapsible && collapsed"
        [class.card__body-wrap--static]="!collapsible">
        <div class="card__body-inner">
          <!-- info / conditions -->
          <div class="flex items-center gap-3 px-4 py-3 mb-4 bg-[#eef4f8] border border-[#dbe6ef] rounded-md text-primary font-bold text-sm">
            <i class="pi pi-exclamation-triangle text-xl shrink-0 text-[#f59e0b]"></i>
            <span>{{ infoText }}</span>
          </div>

          <!-- dropzone -->
          <div
            class="flex flex-col items-center justify-center gap-3.5 min-h-[220px] border border-[#dce4ea] rounded-lg text-center text-[#6b7785] cursor-pointer transition-colors hover:bg-[#f8fafc]"
            [ngClass]="{ 'border-primary bg-[#eef4fb]': isDragging, 'opacity-60 pointer-events-none': isDisabled, '!border-red-400': hasError }"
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

          @if (hasError) {
            <small class="text-red-500 text-xs block mt-1">
              @if (control?.errors?.['required']) { กรุณาแนบเอกสารอย่างน้อย 1 ไฟล์ }
            </small>
          }

          @if (items.length) {
            <p-table [value]="items" [paginator]="true" [rows]="rows"
              [rowsPerPageOptions]="[5,10,20]" [showCurrentPageReport]="true"
              currentPageReportTemplate="แสดง {first} ถึง {last} จาก {totalRecords} รายการ"
              styleClass="p-datatable-sm mt-4">
              <ng-template pTemplate="header">
                <tr>
                  <th pSortableColumn="no" class="w-[90px]">ลำดับ <p-sortIcon field="no" /></th>
                  <th pSortableColumn="name" class="text-center">ชื่อเอกสาร <p-sortIcon field="name" /></th>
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
      </div>
    </div>
  `,
})
export class FileAttachmentComponent implements ControlValueAccessor, DoCheck {
  @Input() title = 'แนบเอกสารประกอบ';
  /** Maximum size per file (MB) */
  @Input() maxFileSizeMb = 100;
  /** Allowed file extensions */
  @Input() acceptedExtensions: string[] = ['.pdf', '.xlsx', '.docx'];
  /** Maximum file name length (characters) */
  @Input() maxFileNameLength = 50;
  /** Allow attaching multiple files */
  @Input() multiple = true;
  /** Show collapse/expand button */
  @Input() collapsible = true;
  /** Number of rows per page in the table */
  @Input() rows = 5;
  /** Conditions text (leave empty = auto-generated from inputs) */
  @Input() set infoMessage(v: string) { this._infoMessage = v; }

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  private readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly messageService = inject(MessageService, { optional: true });
  private readonly confirmService = inject(ConfirmationService, { optional: true });

  value: File[] = [];
  items: AttachItem[] = [];
  isDisabled = false;
  isDragging = false;
  collapsed = false;
  _isRequired = false;
  private _lastValidator: unknown = null;
  private _infoMessage = '';

  private _onChange: (v: File[]) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  get control(): FormControl | null {
    return this.ngControl?.control instanceof FormControl
      ? this.ngControl.control : null;
  }

  get hasError(): boolean {
    const c = this.control;
    return !!(c?.invalid && (c.touched || c.dirty));
  }

  ngDoCheck(): void {
    const validator = this.control?.validator ?? null;
    if (validator !== this._lastValidator) {
      this._lastValidator = validator;
      const v = validator ? validator(new FormControl('')) : null;
      this._isRequired = !!(v?.['required']);
    }
  }

  get accept(): string { return this.acceptedExtensions.join(','); }

  get infoText(): string {
    if (this._infoMessage) return this._infoMessage;
    const exts = this.acceptedExtensions.join(', ');
    return `ระบบสามารถรับไฟล์แนบได้ขนาดสูงสุด ${this.maxFileSizeMb} MB และแนบได้เฉพาะไฟล์ที่เป็น ${exts} เท่านั้น `
      + `โดยชื่อไฟล์แต่ละไฟล์ต้องมีความยาวไม่เกิน ${this.maxFileNameLength} ตัวอักษร`;
  }

  toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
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
    input.value = ''; 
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
  writeValue(val: File[]): void                   { this.value = val ?? []; this.syncItems(); this.cdr.markForCheck(); }
  registerOnChange(fn: (v: File[]) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; this.cdr.markForCheck(); }
}
