import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { InputMaskModule } from 'primeng/inputmask';

let _uid = 0;

@Component({
  selector: 'app-inputmask',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, InputMaskModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-inputmask
        [inputId]="uid"
        [(ngModel)]="value"
        (ngModelChange)="onValueChanged($event)"
        [mask]="mask"
        [placeholder]="placeholder"
        [disabled]="isDisabled"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (onBlur)="onBlur()"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required'] || control?.errors?.['empty']) {
            กรุณากรอกข้อมูล
          } @else {
            รูปแบบข้อมูลไม่ถูกต้อง
          }
        </small>
      }
    </div>
  `,
})
export class InputMaskComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  /** Mask pattern, e.g. '999-999-9999' (phone number), '9-9999-99999-99-9' (national ID number) */
  @Input() mask = '';
  @Input() placeholder = '';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'msk-' + (++_uid);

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

  onValueChanged(val: string): void { this._onChange(val); }
  onBlur(): void                    { this._onTouched(); }

  writeValue(val: string): void                   { this.value = val ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; this.cdr.markForCheck(); }
}
