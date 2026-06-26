import {
  Component, Input, signal, computed, inject, DoCheck, ElementRef, ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NgControl, FormControl } from '@angular/forms';
import { Overlay, OverlayModule } from '@angular/cdk/overlay';
import {
  addMonths, addYears, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, isSameDay, isSameMonth, isToday, isWithinInterval, parse, isValid,
} from 'date-fns';

/**
 * app-datepicker — Buddhist-Era datepicker.
 *
 * Built on @angular/cdk Overlay + date-fns + native Intl. The model is always a
 * normal Gregorian JS Date (single) or [start, end] (range); the พ.ศ. display is
 * produced at the *formatting* layer via Intl 'th-TH-u-ca-buddhist' — no +543
 * DOM hacking, no dependency on a third-party calendar library.
 */

const beHeader = new Intl.DateTimeFormat('th-TH-u-ca-buddhist', { month: 'long', year: 'numeric' });
const beFull = new Intl.DateTimeFormat('th-TH-u-ca-buddhist', { day: '2-digit', month: '2-digit', year: 'numeric' });
const beYear = (d: Date) =>
  new Intl.DateTimeFormat('th-TH-u-ca-buddhist', { year: 'numeric' }).format(d).replace(/\D/g, '');

const WEEKDAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const MONTHS_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

type View = 'day' | 'month' | 'year';
type DpValue = Date | Date[] | null;

@Component({
  selector: 'app-datepicker',
  standalone: true,
  imports: [CommonModule, OverlayModule],
  styles: [`
    :host { display: block; }
    .field label { display:block; margin-bottom:6px; font-weight:600; color:var(--dad-on-surface); font-size:var(--dad-form-font-size); }
    .field .required { color:var(--dad-error); margin-left:2px; }
    .dp-input-wrap { position:relative; }
    .dp-input {
      width:100%; height:var(--dad-form-height); box-sizing:border-box;
      border:1px solid var(--dad-outline-variant); border-radius:8px;
      padding:0 38px 0 var(--dad-form-padding-x);
      font-family:var(--dad-font-family); font-size:var(--dad-form-font-size); color:var(--dad-on-surface);
      background:#fff; transition:border-color .15s, box-shadow .15s; outline:none;
    }
    .dp-input:focus { border-color:var(--dad-primary); box-shadow:0 0 0 3px rgba(0,56,120,.12); }
    .dp-input.invalid { border-color:var(--dad-error); }
    .dp-input.invalid:focus { box-shadow:0 0 0 3px rgba(186,26,26,.12); }
    .dp-input:disabled { background:var(--dad-surface-container-low); color:var(--dad-outline); cursor:not-allowed; }
    .dp-icon {
      position:absolute; right:10px; top:50%; transform:translateY(-50%);
      color:var(--dad-primary); cursor:pointer; background:none; border:0; padding:4px; line-height:0;
    }
    .dp-icon:disabled { color:var(--dad-outline); cursor:not-allowed; }
    .dp-err { display:block; margin-top:4px; color:var(--dad-error); font-size:12px; }
    /* ---- panel ---- */
    .dp-panel {
      width:286px; background:#fff; border:1px solid var(--dad-outline-variant); border-radius:12px;
      box-shadow:var(--dad-elevation-2); padding:10px; font-family:var(--dad-font-family);
      animation:dpIn .12s ease-out; z-index:var(--z-overlay);
    }
    @keyframes dpIn { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:none; } }
    .dp-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
    .dp-nav { width:30px; height:30px; border:0; border-radius:8px; background:transparent; cursor:pointer;
      color:var(--dad-on-surface-variant); font-size:16px; display:grid; place-items:center; }
    .dp-nav:hover { background:var(--dad-surface-container-low); }
    .dp-title { border:0; background:transparent; cursor:pointer; font-weight:700; font-size:14px;
      color:var(--dad-primary); padding:4px 10px; border-radius:8px; }
    .dp-title:hover { background:var(--dad-surface-container-low); }
    .dp-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:2px; }
    .dp-wd { text-align:center; font-size:11px; color:var(--dad-on-surface-variant); font-weight:600; padding:4px 0; }
    .dp-cell { border:0; background:transparent; cursor:pointer; aspect-ratio:1; border-radius:8px;
      font-size:13px; color:var(--dad-on-surface); display:grid; place-items:center; position:relative; }
    .dp-cell:hover { background:var(--dad-surface-container-low); }
    .dp-cell.muted { color:var(--dad-outline); }
    .dp-cell.today { box-shadow:inset 0 0 0 1px var(--dad-primary); font-weight:700; }
    .dp-cell.inrange { background:rgba(0,56,120,.10); border-radius:0; }
    .dp-cell.sel { background:var(--dad-primary); color:#fff; font-weight:700; border-radius:8px; }
    .dp-mygrid { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; padding:4px; }
    .dp-mybtn { border:0; background:var(--dad-surface-container-low); border-radius:8px; cursor:pointer;
      padding:10px 0; font-size:13px; color:var(--dad-on-surface); }
    .dp-mybtn:hover { background:var(--dad-surface-container-highest); }
    .dp-mybtn.sel { background:var(--dad-primary); color:#fff; font-weight:700; }
    .dp-foot { display:flex; justify-content:space-between; margin-top:8px; padding-top:8px;
      border-top:1px solid var(--dad-surface-container-highest); }
    .dp-foot button { border:0; background:transparent; cursor:pointer; font-size:13px; font-weight:600;
      color:var(--dad-primary); padding:4px 8px; border-radius:6px; }
    .dp-foot button:hover { background:var(--dad-surface-container-low); }
  `],
  template: `
    <div class="field">
      @if (label) {
        <label>{{ label }}@if (_isRequired) { <span class="required">*</span> }</label>
      }
      <div class="dp-input-wrap">
        <input #inp class="dp-input" type="text" [class.invalid]="hasError"
               [value]="display()" [placeholder]="placeholder"
               [readonly]="selectionMode === 'range'" [disabled]="isDisabled"
               (input)="onType($event)" (focus)="onFocus()" (blur)="onInputBlur()"
               (keydown.escape)="close()" />
        <button type="button" class="dp-icon" [disabled]="isDisabled" (click)="toggle()" aria-label="เปิดปฏิทิน">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
          </svg>
        </button>
      </div>
      @if (hasError && control?.errors?.['required']) {
        <small class="dp-err">กรุณาเลือกวันที่</small>
      }
    </div>

    <ng-template cdkConnectedOverlay [cdkConnectedOverlayOrigin]="inp"
      [cdkConnectedOverlayOpen]="isOpen()" [cdkConnectedOverlayHasBackdrop]="true"
      cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
      (backdropClick)="close()" (detach)="close()">
      <div class="dp-panel">
        <div class="dp-head">
          <button class="dp-nav" (click)="prev()">‹</button>
          <button class="dp-title" (click)="cycleView()">{{ title() }}</button>
          <button class="dp-nav" (click)="next()">›</button>
        </div>

        @switch (view()) {
          @case ('day') {
            <div class="dp-grid">
              @for (w of weekdays; track w) { <div class="dp-wd">{{ w }}</div> }
              @for (d of days(); track d.getTime()) {
                <button class="dp-cell"
                  [class.muted]="!sameMonth(d)" [class.today]="isToday(d)"
                  [class.inrange]="inRange(d)" [class.sel]="isSel(d)"
                  (click)="pickDay(d)">{{ d.getDate() }}</button>
              }
            </div>
          }
          @case ('month') {
            <div class="dp-mygrid">
              @for (m of months; track m.i) {
                <button class="dp-mybtn" [class.sel]="m.i === cursor().getMonth()"
                  (click)="pickMonth(m.i)">{{ m.name }}</button>
              }
            </div>
          }
          @case ('year') {
            <div class="dp-mygrid">
              @for (y of yearGrid(); track y) {
                <button class="dp-mybtn" [class.sel]="y === cursor().getFullYear()"
                  (click)="pickYear(y)">{{ y + 543 }}</button>
              }
            </div>
          }
        }

        <div class="dp-foot">
          <button (click)="pickToday()">วันนี้</button>
          <button (click)="clear()">ล้าง</button>
        </div>
      </div>
    </ng-template>
  `,
})
export class DatePickerComponent implements ControlValueAccessor, DoCheck {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() selectionMode: 'single' | 'range' = 'single';
  @Input() showOnFocus = true;
  @Input() buddhistEra = true; // kept for API compat — BE is always on
  @Input() set disabled(v: boolean | string) { this.isDisabled = v === '' || !!v; }

  @ViewChild('inp') inp!: ElementRef<HTMLInputElement>;
  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly overlay = inject(Overlay); // ensures CDK Overlay providers are present

  readonly weekdays = WEEKDAYS;
  readonly months = MONTHS_TH.map((name, i) => ({ name, i }));
  readonly isToday = isToday;

  isDisabled = false;
  _isRequired = false;
  private _lastValidator: unknown = null;

  private readonly _value = signal<DpValue>(null);
  readonly cursor = signal<Date>(startOfMonth(new Date()));
  readonly view = signal<View>('day');
  readonly isOpen = signal(false);

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  get control(): FormControl | null {
    return this.ngControl?.control instanceof FormControl ? this.ngControl.control : null;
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
      this._isRequired = !!v?.['required'];
    }
  }

  // ---- range helpers ----
  private get rangeStart(): Date | null {
    const v = this._value();
    return Array.isArray(v) ? v[0] ?? null : null;
  }
  private get rangeEnd(): Date | null {
    const v = this._value();
    return Array.isArray(v) ? v[1] ?? null : null;
  }

  readonly display = computed(() => {
    const v = this._value();
    if (!v) return '';
    if (Array.isArray(v)) {
      if (!v[0]) return '';
      return v[1] ? `${beFull.format(v[0])} – ${beFull.format(v[1])}` : `${beFull.format(v[0])} – …`;
    }
    return beFull.format(v);
  });

  readonly title = computed(() => {
    const c = this.cursor();
    if (this.view() === 'day') return beHeader.format(c);
    if (this.view() === 'month') return `พ.ศ. ${beYear(c)}`;
    const base = c.getFullYear() - (c.getFullYear() % 10);
    return `พ.ศ. ${base + 543} – ${base + 543 + 9}`;
  });

  readonly days = computed(() => {
    const c = this.cursor();
    return eachDayOfInterval({ start: startOfWeek(startOfMonth(c)), end: endOfWeek(endOfMonth(c)) });
  });

  readonly yearGrid = computed(() => {
    const base = this.cursor().getFullYear() - (this.cursor().getFullYear() % 10);
    return Array.from({ length: 12 }, (_, i) => base - 1 + i);
  });

  sameMonth = (d: Date) => isSameMonth(d, this.cursor());

  isSel = (d: Date): boolean => {
    const v = this._value();
    if (!v) return false;
    if (Array.isArray(v)) return (!!v[0] && isSameDay(d, v[0])) || (!!v[1] && isSameDay(d, v[1]));
    return isSameDay(d, v);
  };

  inRange = (d: Date): boolean => {
    const s = this.rangeStart, e = this.rangeEnd;
    if (!s || !e) return false;
    return isWithinInterval(d, { start: s, end: e }) && !isSameDay(d, s) && !isSameDay(d, e);
  };

  // ---- open/close ----
  onFocus() { if (this.showOnFocus) this.open(); }
  open() { if (!this.isDisabled) this.isOpen.set(true); }
  close() { this.isOpen.set(false); this.view.set('day'); this._onTouched(); }
  toggle() { this.isOpen() ? this.close() : this.open(); }
  onInputBlur() { this._onTouched(); }

  // ---- nav ----
  prev() { this.shift(-1); }
  next() { this.shift(1); }
  private shift(dir: number) {
    const v = this.view();
    this.cursor.update((c) => v === 'day' ? addMonths(c, dir) : v === 'month' ? addYears(c, dir) : addYears(c, dir * 10));
  }
  cycleView() { this.view.update((v) => v === 'day' ? 'month' : v === 'month' ? 'year' : 'day'); }

  // ---- pick ----
  pickDay(d: Date) {
    if (this.selectionMode === 'range') {
      const s = this.rangeStart, e = this.rangeEnd;
      if (!s || (s && e)) {
        this.commit([d]);                     // start a fresh range
      } else {
        this.commit(d < s ? [d, s] : [s, d]);
        this.close();
      }
    } else {
      this.commit(d);
      this.close();
    }
  }
  pickMonth(m: number) { this.cursor.update((c) => new Date(c.getFullYear(), m, 1)); this.view.set('day'); }
  pickYear(y: number) { this.cursor.update((c) => new Date(y, c.getMonth(), 1)); this.view.set('month'); }
  pickToday() { this.pickDay(new Date()); }
  clear() { this.commit(null); this.close(); }

  private commit(v: DpValue) {
    this._value.set(v);
    const anchor = Array.isArray(v) ? v[0] : v;
    if (anchor) this.cursor.set(startOfMonth(anchor));
    // a half-picked range ([start] only) is not a valid form value yet
    this._onChange(Array.isArray(v) && !v[1] ? null : v);
  }

  // ---- manual typing (single mode): accept พ.ศ. → convert to ค.ศ. ----
  onType(e: Event) {
    if (this.selectionMode === 'range') return;
    const raw = (e.target as HTMLInputElement).value.trim();
    const m = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!m) return;
    const d = parse(`${m[1]}/${m[2]}/${+m[3] - 543}`, 'd/M/yyyy', new Date());
    if (isValid(d)) { this._value.set(d); this.cursor.set(startOfMonth(d)); this._onChange(d); }
  }

  // ---- ControlValueAccessor ----
  private _onChange: (v: DpValue) => void = () => {};
  private _onTouched: () => void = () => {};
  writeValue(v: DpValue) {
    this._value.set(v ?? null);
    const anchor = Array.isArray(v) ? v[0] : v;
    if (anchor) this.cursor.set(startOfMonth(anchor));
  }
  registerOnChange(fn: (v: DpValue) => void) { this._onChange = fn; }
  registerOnTouched(fn: () => void) { this._onTouched = fn; }
  setDisabledState(d: boolean) { this.isDisabled = d; }
}
