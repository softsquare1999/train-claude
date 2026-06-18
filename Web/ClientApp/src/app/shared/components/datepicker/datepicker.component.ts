import { Component, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

let _uid = 0;

@Component({
  selector: 'app-datepicker',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePickerModule],
  styles: [
    `:host { display: block; }`,
    `.dad-icon-cal { width:18px;height:18px;cursor:pointer;color:#64727c; }`,
  ],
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
        [placeholder]="placeholder"
        [disabled]="isDisabled"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (onBlur)="onBlur()"
      >
        <ng-template #inputicon let-clickCallBack="clickCallBack">
          <svg class="dad-icon-cal" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
            aria-hidden="true" (click)="clickCallBack($event)">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25
                 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0
                 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5
                 m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008Z
                 M9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5
                 V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008
                 v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Z
                 m0 2.25h.008v.008H16.5V15Z" />
          </svg>
        </ng-template>
      </p-datepicker>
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
