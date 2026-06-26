import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';

let _uid = 0;

@Component({
  selector: 'app-number',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, DecimalPipe, FormsModule, InputNumberModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-inputnumber
        [inputId]="uid"
        [(ngModel)]="value"
        (ngModelChange)="onValueChanged($event)"
        [mode]="pMode"
        [currency]="currency"
        [currencyDisplay]="currencyDisplay"
        [locale]="locale"
        [useGrouping]="useGrouping"
        [minFractionDigits]="minFrac"
        [maxFractionDigits]="maxFrac"
        [disabled]="isDisabled"
        inputStyleClass="text-left"
        styleClass="w-full"
        class="w-full"
        (onBlur)="onBlur()"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) {
            กรุณากรอกข้อมูล
          } @else if (control?.errors?.['min']) {
            ค่าขั้นต่ำ {{ control?.errors?.['min']?.min | number:'1.0-2' }}
          } @else if (control?.errors?.['max']) {
            ค่าสูงสุด {{ control?.errors?.['max']?.max | number:'1.0-2' }}
          }
        </small>
      }
    </div>
  `,
})
export class InputNumberComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  /** 'decimal' = number value (integer or decimal) | 'currency' = monetary value */
  @Input() mode: 'decimal' | 'currency' = 'decimal';
  /** Enable decimal places (when mode='decimal') */
  @Input() decimal = false;
  /** Number of decimal digits (when decimal=true) */
  @Input() fractionDigits = 2;
  /** ISO 4217 currency code (when mode='currency') */
  @Input() currency = 'THB';
  /** Currency display format: symbol, code, or name */
  @Input() currencyDisplay: 'symbol' | 'code' | 'name' = 'symbol';
  /** Locale for number formatting */
  @Input() locale = 'th-TH';
  /** Show thousands separator */
  @Input() useGrouping = true;
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'num-' + (++_uid);

  value: number | null = null;
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private _onChange: (v: number | null) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  get pMode(): 'decimal' | 'currency' {
    return this.mode === 'currency' ? 'currency' : 'decimal';
  }

  get minFrac(): number {
    return this.mode === 'currency' ? 2 : (this.decimal ? this.fractionDigits : 0);
  }

  get maxFrac(): number {
    return this.mode === 'currency' ? 2 : (this.decimal ? this.fractionDigits : 0);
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

  onValueChanged(val: number | null): void {
    this._onChange(val);
  }

  onBlur(): void { this._onTouched(); }

  writeValue(val: number | null): void                   { this.value = val ?? null; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: number | null) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void                { this._onTouched = fn; }
  setDisabledState(d: boolean): void                     { this.isDisabled = d; this.cdr.markForCheck(); }
}
