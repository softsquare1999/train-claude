/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';

let _uid = 0;

@Component({
  selector: 'app-radiobutton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, RadioButtonModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label>
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <div style="display:flex;flex-wrap:wrap;gap:20px;min-height:36px;align-items:center">
        @for (opt of options; track getOptVal(opt)) {
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:500">
            <p-radiobutton
              [name]="uid"
              [(ngModel)]="value"
              [value]="getOptVal(opt)"
              (ngModelChange)="onValueChanged($event)"
              [disabled]="isDisabled"
            />
            {{ getOptLabel(opt) }}
          </label>
        }
      </div>
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) { กรุณาเลือกข้อมูล }
        </small>
      }
    </div>
  `,
})
export class RadioButtonComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() options: any[] = [];
  @Input() optionLabel = 'label';
  @Input() optionValue = 'value';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'rdo-' + (++_uid);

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

  getOptLabel(opt: any): string {
    return typeof opt === 'string' ? opt : opt[this.optionLabel];
  }

  getOptVal(opt: any): any {
    return typeof opt === 'string' ? opt : opt[this.optionValue];
  }

  onValueChanged(val: any): void     { this._onChange(val); }
  onBlur(): void                     { this._onTouched(); }

  writeValue(val: any): void                  { this.value = val ?? null; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: any) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void      { this._onTouched = fn; }
  setDisabledState(d: boolean): void           { this.isDisabled = d; this.cdr.markForCheck(); }
}
