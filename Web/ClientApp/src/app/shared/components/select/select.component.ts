/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, ChangeDetectionStrategy, ChangeDetectorRef, Input, inject, DoCheck, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { AutoCompleteModule, AutoCompleteCompleteEvent, AutoComplete } from 'primeng/autocomplete';

let _uid = 0;

@Component({
  selector: 'app-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
        [placeholder]="placeholder"
        [emptyMessage]="emptyMessage"
        [scrollHeight]="scrollHeight"
        [disabled]="isDisabled"
        [styleClass]="hasError ? 'w-full ng-invalid ng-dirty' : 'w-full'"
        class="w-full"
        (click)="onFieldClick($event)"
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
  /** force selection to values from the list only (prevents typing arbitrary values) */
  @Input() forceSelection = true;
  @Input() emptyMessage = 'ไม่พบข้อมูล';
  @Input() scrollHeight = '240px';
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  @Input() set options(v: any[]) {
    this._options = v ?? [];
    // options may arrive after writeValue → re-resolve selected from the pending value
    if (this.selected == null && this._value != null) {
      this.selected = this.findByValue(this._value);
    }
  }
  get options(): any[] { return this._options; }

  @ViewChild(AutoComplete) private readonly ac?: AutoComplete;

  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly cdr = inject(ChangeDetectorRef);
  readonly uid = 'sel-' + (++_uid);

  private _options: any[] = [];
  private _value: any = null;
  /** currently selected option object (model of p-autocomplete) */
  selected: any = null;
  /** list filtered by the search query */
  suggestions: any[] = [];
  private query = '';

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

  // ── helpers to convert option ⇄ label/value ──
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
    const raw = e.query ?? '';
    const q = raw.toLowerCase();
    const selectedLabel = this.labelOf(this.selected).toLowerCase();
    // Opening the dropdown without a new search typed (field value = selected label) → show all options
    if (!q || q === selectedLabel) {
      this.query = '';
      this.suggestions = [...this._options];
      return;
    }
    this.query = raw;
    this.suggestions = this._options.filter(o => this.labelOf(o).toLowerCase().includes(q));
  }

  /** highlights the part matching the search query with <strong> (Angular will sanitize it) */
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
    // forceSelection → sel is an option object when chosen from the list, null when cleared
    this.selected = sel;
    const v = this.valueOf(sel);
    this._value = v;
    this._onChange(v);
  }

  /** Click anywhere on the select to open the dropdown (not only the arrow) */
  onFieldClick(ev: MouseEvent): void {
    const target = ev.target as HTMLElement;
    // Let the arrow/clear buttons handle it themselves as usual
    if (target.closest('.p-autocomplete-dropdown') || target.closest('.p-autocomplete-clear-icon')) return;
    if (this.ac && !this.ac.overlayVisible) {
      this.ac.handleDropdownClick(ev);   // open + show all (same as clicking the arrow)
    }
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
    this.cdr.markForCheck();
  }
  registerOnChange(fn: (v: any) => void): void { this._onChange = fn; }
  registerOnTouched(fn: () => void): void      { this._onTouched = fn; }
  setDisabledState(d: boolean): void           { this.isDisabled = d; this.cdr.markForCheck(); }
}
