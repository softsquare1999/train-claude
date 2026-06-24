import { Component, Input, inject, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';

let _uid = 0;

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, FormsModule, AutoCompleteModule],
  styles: [`:host { display: block; }`],
  template: `
    <div class="field">
      @if (label) {
        <label [for]="uid">
          {{ label }}
          @if (_isRequired) { <span class="required">*</span> }
        </label>
      }
      <p-autocomplete
        [inputId]="uid"
        [(ngModel)]="selected"
        (ngModelChange)="onSelectionChanged($event)"
        [suggestions]="suggestions"
        (completeMethod)="filterOptions($event)"
        [optionLabel]="optionLabel"
        [dropdown]="true"
        [forceSelection]="forceSelection"
        [showClear]="showClear"
        [completeOnFocus]="true"
        [placeholder]="placeholder"
        [emptyMessage]="emptyMessage"
        [scrollHeight]="scrollHeight"
        [disabled]="isDisabled"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (onClear)="onCleared()"
        (onBlur)="onBlur()"
      >
        <ng-template let-option pTemplate="item">
          <span [innerHTML]="highlight(option)"></span>
        </ng-template>
      </p-autocomplete>
      @if (hasError) {
        <small class="text-red-500 text-xs block mt-1">
          @if (control?.errors?.['required']) { กรุณาเลือกข้อมูล }
        </small>
      }
    </div>
  `,
})
export class SelectComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() optionLabel = 'label';
  @Input() optionValue = 'value';
  @Input() placeholder = 'กรุณาเลือก';
  @Input() showClear = true;
  /** บังคับให้เลือกได้เฉพาะค่าจากรายการ (กันพิมพ์ค่ามั่ว) */
  @Input() forceSelection = true;
  @Input() emptyMessage = 'ไม่พบข้อมูล';
  @Input() scrollHeight = '240px';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  @Input() set options(v: any[]) {
    this._options = v ?? [];
    // options อาจมาทีหลัง writeValue → resolve selected ใหม่จากค่าที่ค้างไว้
    if (this.selected == null && this._value != null) {
      this.selected = this.findByValue(this._value);
    }
  }
  get options(): any[] { return this._options; }

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  readonly uid = 'sel-' + (++_uid);

  private _options: any[] = [];
  private _value: any = null;
  /** option object ที่เลือกอยู่ (model ของ p-autocomplete) */
  selected: any = null;
  /** รายการที่กรองตามคำค้น */
  suggestions: any[] = [];
  private query = '';

  isDisabled = false;
  _isRequired = false;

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
    if (this.control?.validator) {
      const v = this.control.validator(new FormControl(''));
      this._isRequired = !!(v?.['required']);
    }
  }

  // ── helpers แปลง option ⇄ label/value ──
  private labelOf(opt: any): string {
    if (opt == null) return '';
    return opt && typeof opt === 'object' ? (opt[this.optionLabel] ?? '') : String(opt);
  }
  private valueOf(opt: any): any {
    if (opt == null) return null;
    return opt && typeof opt === 'object' ? opt[this.optionValue] : opt;
  }
  private findByValue(val: any): any {
    return this._options.find(o => this.valueOf(o) === val) ?? null;
  }

  filterOptions(e: AutoCompleteCompleteEvent): void {
    const q = (e.query ?? '').toLowerCase();
    this.query = e.query ?? '';
    this.suggestions = !q
      ? [...this._options]
      : this._options.filter(o => this.labelOf(o).toLowerCase().includes(q));
  }

  /** ไฮไลต์ส่วนที่ตรงกับคำค้นด้วย <strong> (Angular จะ sanitize ให้) */
  highlight(opt: any): string {
    const text = this.labelOf(opt);
    const q = this.query.trim();
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx < 0) return text;
    const pre = text.slice(0, idx);
    const match = text.slice(idx, idx + q.length);
    const post = text.slice(idx + q.length);
    return `${pre}<strong>${match}</strong>${post}`;
  }

  onSelectionChanged(sel: any): void {
    // forceSelection → sel เป็น option object เมื่อเลือกจากรายการ, เป็น null เมื่อล้าง
    this.selected = sel;
    const v = this.valueOf(sel);
    this._value = v;
    this._onChange(v);
  }

  onCleared(): void {
    this.selected = null;
    this._value = null;
    this._onChange(null);
  }

  onBlur(): void { this._onTouched(); }

  writeValue(val: any): void {
    this._value = val ?? null;
    this.selected = val == null ? null : this.findByValue(val);
  }
  registerOnChange(fn: (v: any) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void      { this._onTouched = fn; }
  setDisabledState(d: boolean): void           { this.isDisabled = d; }
}
