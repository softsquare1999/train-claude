import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

let _uid = 0;

@Component({
  selector: 'app-textbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, InputTextModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <input
        pInputText
        [id]="uid"
        [placeholder]="placeholder"
        [disabled]="isDisabled"
        [value]="value"
        [class.ng-invalid]="hasError"
        [class.ng-dirty]="hasError"
        class="w-full"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required'] || control?.errors?.['empty']) {
            กรุณากรอกข้อมูล
          } @else if (control?.errors?.['email']) {
            รูปแบบอีเมลไม่ถูกต้อง
          } @else if (control?.errors?.['minlength']) {
            ความยาวขั้นต่ำ {{ control?.errors?.['minlength']?.requiredLength }} ตัวอักษร
          } @else if (control?.errors?.['maxlength']) {
            ความยาวสูงสุด {{ control?.errors?.['maxlength']?.requiredLength }} ตัวอักษร
          } @else if (control?.errors?.['pattern']) {
            รูปแบบข้อมูลไม่ถูกต้อง
          } @else if (control?.errors?.['space']) {
            ไม่อนุญาตให้มีช่องว่างนำหน้าหรือต่อท้าย
          }
        </small>
      }
    </div>
  `,
})
export class TextboxComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() preventSpace = true;
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'tbx-' + (++_uid);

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
      ? this.ngControl.control
      : null;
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
    const val = (e.target as HTMLInputElement).value;
    this.value = val;
    this._onChange(val);

    if (this.preventSpace && this.control) {
      if (/(^\s+\S|\S\s+$)/.test(val)) {
        this.control.setErrors({ ...this.control.errors, space: true });
      } else if (this.control.hasError('space')) {
        const err = { ...this.control.errors };
        delete err['space'];
        this.control.setErrors(Object.keys(err).length ? err : null);
      }
    }
  }

  onBlur(): void { this._onTouched(); }

  writeValue(val: string): void          { this.value = val ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void         { this._onTouched = fn; }
  setDisabledState(d: boolean): void              { this.isDisabled = d; this.cdr.markForCheck(); }
}
