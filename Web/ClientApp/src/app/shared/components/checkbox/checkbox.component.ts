import { Component, ChangeDetectionStrategy, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

let _uid = 0;

@Component({
  selector: 'app-checkbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, CheckboxModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label>
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:500;min-height:36px">
        <p-checkbox
          [inputId]="uid"
          [(ngModel)]="value"
          [binary]="true"
          (ngModelChange)="onValueChanged($event)"
          [disabled]="isDisabled"
        />
        @if (checkboxLabel) { {{ checkboxLabel }} }
      </label>
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required'] || control?.errors?.['requiredTrue']) {
            กรุณาเลือก
          }
        </small>
      }
    </div>
  `,
})
export class CheckboxComponent implements ControlValueAccessor, DoCheck {
  /** Label displayed above the checkbox group */
  @Input() label = '';
  /** Text displayed next to the checkbox */
  @Input() checkboxLabel = '';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  readonly uid = 'chk-' + (++_uid);

  value = false;
  isDisabled = false;
  _isRequired = false;

  private _onChange: (v: boolean) => void = () => {};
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
      this._isRequired = !!(v?.['required'] || v?.['requiredTrue']);
    }
  }

  onValueChanged(val: boolean): void  { this._onChange(val); }

  writeValue(val: boolean): void                  { this.value = val ?? false; }
  registerOnChange(fn: (v: boolean) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; }
}
