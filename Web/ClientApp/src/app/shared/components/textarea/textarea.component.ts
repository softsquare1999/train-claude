import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';

let _uid = 0;

@Component({
  selector: 'app-textarea',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TextareaModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <textarea
        pTextarea
        [id]="uid"
        [rows]="rows"
        [placeholder]="placeholder"
        [disabled]="isDisabled"
        [class.ng-invalid]="hasError"
        [class.ng-dirty]="hasError"
        class="w-full"
        (input)="onInput($event)"
        (blur)="onBlur()"
      >{{ value }}</textarea>
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) {
            กรุณากรอกข้อมูล
          } @else if (control?.errors?.['minlength']) {
            ความยาวขั้นต่ำ {{ control?.errors?.['minlength']?.requiredLength }} ตัวอักษร
          } @else if (control?.errors?.['maxlength']) {
            ความยาวสูงสุด {{ control?.errors?.['maxlength']?.requiredLength }} ตัวอักษร
          }
        </small>
      }
    </div>
  `,
})
export class TextareaComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() rows = 4;
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'txa-' + (++_uid);

  value = '';
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private _onChange: (v: string) => void = () => {};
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

  onInput(e: Event): void {
    const val = (e.target as HTMLTextAreaElement).value;
    this.value = val;
    this._onChange(val);
  }

  onBlur(): void { this._onTouched(); }

  writeValue(val: string): void                          { this.value = val ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void        { this._onChange = fn; }
  registerOnTouched(fn: () => void): void                { this._onTouched = fn; }
  setDisabledState(d: boolean): void                     { this.isDisabled = d; this.cdr.markForCheck(); }
}
