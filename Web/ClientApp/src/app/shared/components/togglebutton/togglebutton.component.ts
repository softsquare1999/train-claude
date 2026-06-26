import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { ToggleButtonModule } from 'primeng/togglebutton';

let _uid = 0;

@Component({
  selector: 'app-togglebutton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, ToggleButtonModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label>
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <div style="min-height:36px;display:flex;align-items:center">
        <p-togglebutton
          [(ngModel)]="value"
          (ngModelChange)="onValueChanged($event)"
          [onLabel]="onLabel"
          [offLabel]="offLabel"
          [onIcon]="onIcon"
          [offIcon]="offIcon"
          [disabled]="isDisabled"
        />
      </div>
    </div>
  `,
})
export class ToggleButtonComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() onLabel = 'เปิดใช้งาน';
  @Input() offLabel = 'ปิดใช้งาน';
  @Input() onIcon = 'pi pi-check';
  @Input() offIcon = 'pi pi-times';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'tbtn-' + (++_uid);

  value = false;
  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private _onChange: (v: boolean) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  get control(): FormControl | null {
    return this.ngControl?.control instanceof FormControl
      ? this.ngControl.control : null;
  }

  ngDoCheck(): void {
    const validator = this.control?.validator ?? null;
    if (validator !== this._lastValidator) {
      this._lastValidator = validator;
      const v = validator ? validator(new FormControl('')) : null;
      this._isRequired = !!(v?.['required']);
    }
  }

  onValueChanged(val: boolean): void  { this._onChange(val); }

  writeValue(val: boolean): void                  { this.value = val ?? false; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: boolean) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void          { this._onTouched = fn; }
  setDisabledState(d: boolean): void               { this.isDisabled = d; this.cdr.markForCheck(); }
}
