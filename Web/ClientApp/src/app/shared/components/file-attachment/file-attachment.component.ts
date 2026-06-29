import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, Output, EventEmitter, ViewChild, ElementRef, inject, DoCheck, booleanAttribute } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { MessageService, ConfirmationService } from 'primeng/api';
import { TableDefaultsDirective } from '@app/shared/directives/table-defaults.directive';

/** A file already stored on the server (metadata only — no local File blob). */
export interface ExistingAttachment {
  id: number;
  name: string;
  size: number;
  contentType?: string;
}

/** Attachment value item: either a freshly picked File or an ExistingAttachment from the server. */
export type AttachmentItem = File | ExistingAttachment;

interface AttachItem { no: number; name: string; size: number; item: AttachmentItem; isExisting: boolean; }

/**
 * app-file-attachment — file attachment box (drag-drop + file list table + validation)
 *
 * - ControlValueAccessor: value is AttachmentItem[] (new File objects and/or ExistingAttachment),
 *   bindable via formControlName / [(ngModel)]
 * - Validates: file type (acceptedExtensions), per-file size (maxFileSizeMb), file name length (maxFileNameLength)
 * - viewOnly: hides the dropzone + delete action (files can still be clicked to open) — for read-only views
 * - flat: drops the card chrome + section title — for embedding inside a dialog
 * - For server files, emits (downloadExisting)/(removeExisting) so the parent can call the backend
 */
@Component({
  selector: 'app-file-attachment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, TableModule, TableDefaultsDirective],
  host: { class: 'block' },
  styles: [`
    .file-attach {
      background: #fff;
      border: 1px solid #dce4ea;
      border-radius: 12px;                          /* match app-card radius */
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);    /* match app-card shadow */
      padding: 24px;                                /* match app-card padding */
      transition: padding var(--card-collapse-duration, 280ms) ease;
    }
    .file-attach--collapsed {
      padding-top: 16px;                            /* match app-card collapsed padding */
      padding-bottom: 16px;
    }
    /* flat: blend into a parent container (e.g. a dialog) — no card chrome */
    .file-attach--flat {
      border: 0;
      border-radius: 0;
      box-shadow: none;
      padding: 0;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 16px;                              /* match app-card title */
      font-weight: 600;
      line-height: 1.4;
      margin-bottom: 16px;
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
      [class.file-attach--flat]="flat"
      [style.--card-collapse-duration.ms]="280">
      @if (!flat) {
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
      }

      <div
        class="card__body-wrap"
        [class.card__body-wrap--collapsed]="collapsible && collapsed"
        [class.card__body-wrap--static]="!collapsible">
        <div class="card__body-inner">
          @if (!viewOnly) {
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
          }

          @if (hasError) {
            <small class="text-red-500 text-xs block mt-1">
              @if (control?.errors?.['required']) { กรุณาแนบเอกสารอย่างน้อย 1 ไฟล์ }
            </small>
          }

          @if (items.length) {
            <p-table [value]="items" appTable [paginator]="true" [rows]="rows" [styleClass]="viewOnly ? '' : 'mt-4'">
              <ng-template pTemplate="header">
                <tr>
                  <th pSortableColumn="no" class="w-[90px] text-center">ลำดับ <p-sortIcon field="no" /></th>
                  <th pSortableColumn="name" class="text-center">ชื่อเอกสาร <p-sortIcon field="name" /></th>
                  @if (!viewOnly) {
                    <th class="w-[80px] text-center">ลบ</th>
                  }
                </tr>
              </ng-template>
              <ng-template pTemplate="body" let-row>
                <tr>
                  <td class="text-center">{{ row.no }}</td>
                  <td class="text-start">
                    <a class="inline-flex items-center gap-2 text-primary font-semibold cursor-pointer break-all hover:underline"
                      (click)="download(row.item)">
                      <i class="pi pi-paperclip text-xs opacity-70"></i>{{ row.name }}
                    </a>
                  </td>
                  @if (!viewOnly) {
                    <td class="text-center">
                      <div class="inline-flex items-center justify-center">
                        <button type="button" title="ลบ" aria-label="ลบ"
                          class="dad-table-action dad-table-action--danger"
                          [disabled]="isDisabled" (click)="removeFile(row.item)">
                          <i class="pi pi-trash"></i>
                        </button>
                      </div>
                    </td>
                  }
                </tr>
              </ng-template>
            </p-table>
          } @else if (viewOnly) {
            <div class="flex flex-col items-center justify-center gap-2 py-10 text-[#8a97a6]">
              <i class="pi pi-inbox text-4xl"></i>
              <span class="text-sm">ไม่มีเอกสารแนบ</span>
            </div>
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
  /** View-only mode: hide the dropzone + delete action (files can still be opened). */
  @Input({ transform: booleanAttribute }) viewOnly = false;
  /** Flat mode: drop the card chrome (border/shadow/padding) + section title — for embedding in a dialog. */
  @Input({ transform: booleanAttribute }) flat = false;

  /** Emitted when the user clicks an already-stored (server) file to open it. */
  @Output() downloadExisting = new EventEmitter<ExistingAttachment>();
  /** Emitted when the user removes an already-stored (server) file (the parent deletes it on save). */
  @Output() removeExisting = new EventEmitter<ExistingAttachment>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  private readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly messageService = inject(MessageService, { optional: true });
  private readonly confirmService = inject(ConfirmationService, { optional: true });

  value: AttachmentItem[] = [];
  items: AttachItem[] = [];
  isDisabled = false;
  isDragging = false;
  collapsed = false;
  _isRequired = false;
  private _lastValidator: unknown = null;
  private _infoMessage = '';

  private _onChange: (v: AttachmentItem[]) => void = () => {};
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
      if (this.value.some(i => i.name === file.name && i.size === file.size)) {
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

  removeFile(item: AttachmentItem): void {
    if (!this.confirmService) { this.doRemove(item); return; }
    this.confirmService.confirm({
      message: `ต้องการลบไฟล์ "${item.name}" ใช่หรือไม่?`,
      header: 'ยืนยันการลบ',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'ลบ',
      rejectLabel: 'ยกเลิก',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.doRemove(item),
    });
  }

  private doRemove(item: AttachmentItem): void {
    // For a server file, notify the parent so it can delete it on save.
    if (!(item instanceof File)) this.removeExisting.emit(item);
    this.value = this.value.filter(i => i !== item);
    this.emit();
    this.messageService?.add({ severity: 'success', summary: 'ลบไฟล์แล้ว', detail: item.name, life: 2000 });
  }

  download(item: AttachmentItem): void {
    if (!(item instanceof File)) {
      // Server file — let the parent open it (it has the service + auth context).
      this.downloadExisting.emit(item);
      return;
    }
    // Newly-added local file — preview it directly in a new tab.
    const url = URL.createObjectURL(item);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  private emit(): void {
    this.syncItems();
    this._onChange(this.value);
    this._onTouched();
  }

  private syncItems(): void {
    this.items = this.value.map((item, i) => ({
      no: i + 1,
      name: item.name,
      size: item.size,
      item,
      isExisting: !(item instanceof File),
    }));
  }

  private error(detail: string): void {
    this.messageService?.add({ severity: 'error', summary: 'แนบไฟล์ไม่สำเร็จ', detail, life: 4000 });
  }

  // ── CVA ──
  writeValue(val: AttachmentItem[]): void                   { this.value = val ?? []; this.syncItems(); this.cdr.markForCheck(); }
  registerOnChange(fn: (v: AttachmentItem[]) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void                    { this._onTouched = fn; }
  setDisabledState(d: boolean): void                         { this.isDisabled = d; this.cdr.markForCheck(); }
}
