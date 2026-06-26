import { Component, ChangeDetectionStrategy, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

let _uid = 0;

@Component({
  selector: 'app-datepicker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, DatePickerModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-datepicker
        [inputId]="uid"
        [(ngModel)]="value"
        (ngModelChange)="onValueChanged($event)"
        [dateFormat]="dateFormat"
        [selectionMode]="selectionMode"
        [showIcon]="true"
        [iconDisplay]="'input'"
        [showOnFocus]="showOnFocus"
        [showTime]="showTime"
        [timeOnly]="timeOnly"
        [showButtonBar]="true"
        [placeholder]="placeholder"
        [disabled]="isDisabled"
        panelStyleClass="dad-datepicker-panel"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (onBlur)="onBlur()"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) { กรุณาเลือกวันที่ }
        </small>
      }
    </div>
  `,
})
export class DatePickerComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() dateFormat = 'dd/mm/yy';
  @Input() selectionMode: 'single' | 'range' | 'multiple' = 'single';
  @Input() showTime = false;
  @Input() timeOnly = false;
  @Input() showOnFocus = true;
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  readonly uid = 'dp-' + (++_uid);

  value: Date | Date[] | null = null;
  isDisabled = false;
  _isRequired = false;

  private _onChange: (v: Date | Date[] | null) => void = () => {};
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
    if (this.control?.validator) {
      const v = this.control.validator(new FormControl(''));
      this._isRequired = !!(v?.['required']);
    }
  }

  onValueChanged(val: Date | Date[] | null): void { this._onChange(val); }
  onBlur(): void                                  { this._onTouched(); }

  writeValue(val: Date | Date[] | null): void                  { this.value = val ?? null; }
  registerOnChange(fn: (v: Date | Date[] | null) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void                       { this._onTouched = fn; }
  setDisabledState(d: boolean): void                            { this.isDisabled = d; }
}
