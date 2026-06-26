/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';

let _uid = 0;

@Component({
  selector: 'app-selectbutton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, SelectButtonModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label>
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-selectbutton
        [(ngModel)]="value"
        (ngModelChange)="onValueChanged($event)"
        [options]="options"
        [optionLabel]="optionLabel"
        [optionValue]="optionValue"
        [multiple]="multiple"
        [disabled]="isDisabled"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) { กรุณาเลือกข้อมูล }
        </small>
      }
    </div>
  `,
})
export class SelectButtonComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() options: any[] = [];
  @Input() optionLabel = 'label';
  @Input() optionValue = 'value';
  @Input() multiple = false;
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'sbtn-' + (++_uid);

  value: any = null;
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private _onChange: (v: any) => void = () => {};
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

  onValueChanged(val: any): void      { this._onChange(val); }
  onBlur(): void                      { this._onTouched(); }

  writeValue(val: any): void                  { this.value = val ?? null; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: any) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void      { this._onTouched = fn; }
  setDisabledState(d: boolean): void           { this.isDisabled = d; this.cdr.markForCheck(); }
}
