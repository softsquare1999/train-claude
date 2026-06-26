import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { FileUploadModule, FileSelectEvent } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';

let _uid = 0;

@Component({
  selector: 'app-fileupload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, FileUploadModule, ButtonModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label>
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-fileupload
        [mode]="mode"
        [accept]="accept"
        [maxFileSize]="maxFileSize"
        [multiple]="multiple"
        [auto]="false"
        [customUpload]="true"
        [disabled]="isDisabled"
        [chooseLabel]="chooseLabel"
        chooseIcon="pi pi-paperclip"
        (onSelect)="onSelect($event)"
        (onClear)="onClear()"
      />
      @if (value.length) {
        <ul class="mt-2 text-sm text-gray-600 list-none p-0 m-0">
          @for (f of value; track f.name) {
            <li class="flex items-center gap-2">
              <i class="pi pi-file"></i> {{ f.name }}
              <span class="text-xs text-gray-400">({{ (f.size / 1024) | number:'1.0-0' }} KB)</span>
            </li>
          }
        </ul>
      }
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required'] || control?.errors?.['empty']) {
            กรุณาเลือกไฟล์
          }
        </small>
      }
    </div>
  `,
})
export class FileUploadComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  /** 'basic' = choose-file button only | 'advanced' = with preview/list */
  @Input() mode: 'basic' | 'advanced' = 'basic';
  /** MIME / extension filter, e.g. 'image/*' or '.pdf,.docx' */
  @Input() accept = '';
  /** Maximum file size (bytes) */
  @Input() maxFileSize = 0;
  @Input() multiple = false;
  @Input() chooseLabel = 'เลือกไฟล์';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'upl-' + (++_uid);

  value: File[] = [];
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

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

  onSelect(e: FileSelectEvent): void {
    this.value = this.multiple ? [...e.currentFiles] : e.currentFiles.slice(0, 1);
    this._onChange(this.value);
    this._onTouched();
  }

  onClear(): void {
    this.value = [];
    this._onChange(this.value);
    this._onTouched();
  }

  writeValue(val: File[]): void                   { this.value = val ?? []; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: File[]) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; this.cdr.markForCheck(); }
}
