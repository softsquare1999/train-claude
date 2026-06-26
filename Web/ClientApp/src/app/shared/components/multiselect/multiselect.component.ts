import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';

let _uid = 0;

@Component({
  selector: 'app-multiselect',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, MultiSelectModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-multiselect
        [inputId]="uid"
        [(ngModel)]="value"
        (ngModelChange)="onValueChanged($event)"
        [options]="options"
        [optionLabel]="optionLabel"
        [optionValue]="optionValue"
        [placeholder]="placeholder"
        [showClear]="showClear"
        [filter]="filter"
        [maxSelectedLabels]="maxSelectedLabels"
        [selectedItemsLabel]="selectedItemsLabel"
        [disabled]="isDisabled"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (onBlur)="onBlur()"
      />
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) { กรุณาเลือกข้อมูล }
        </small>
      }
    </div>
  `,
})
export class MultiSelectComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() options: unknown[] = [];
  @Input() optionLabel = 'label';
  @Input() optionValue = 'value';
  @Input() placeholder = 'กรุณาเลือก';
  @Input() showClear = true;
  @Input() filter = true;
  @Input() maxSelectedLabels = 3;
  @Input() selectedItemsLabel = '{0} รายการที่เลือก';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'msel-' + (++_uid);

  value: unknown[] = [];
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private _onChange: (v: unknown[]) => void = () => {};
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

  onValueChanged(val: unknown[]): void { this._onChange(val ?? []); }
  onBlur(): void                       { this._onTouched(); }

  writeValue(val: unknown): void                     { this.value = Array.isArray(val) ? val : []; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: unknown[]) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void            { this._onTouched = fn; }
  setDisabledState(d: boolean): void              { this.isDisabled = d; this.cdr.markForCheck(); }
}
