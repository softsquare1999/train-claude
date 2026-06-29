import { Component, ChangeDetectionStrategy, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type StepStatus = 'done' | 'active' | 'error' | 'pending';
export type StepVariant = 'number' | 'icon' | 'status';
export type StepBulletContent = 'number' | 'icon' | 'none';

export interface StepItem {
  /** Main step title */
  label: string;
  /** PrimeIcons class (e.g. 'pi pi-user') — used when bulletContent is 'icon' or variant is 'icon' */
  icon?: string;
  /**
   * Circle content — default 'number'
   *  - number : step index (linear done steps show ✓)
   *  - icon   : icon from `icon` field
   *  - none   : empty circle
   * If omitted but `icon` is set, defaults to 'icon'
   */
  bulletContent?: StepBulletContent;
  /** Explicit status used by the 'status' variant */
  status?: StepStatus;
  /** Disable clicking this step when clickable=true */
  disabled?: boolean;
}

/**
 * Display stepper with 3 layouts:
 *  - 'number' : numbered circles, state derived from activeIndex
 *  - 'icon'   : icon inside each circle, state derived from activeIndex
 *  - 'status' : each step shows its own status color + caption (status field)
 *
 * Navigation:
 *  - linear=true  (default) — steps before activeIndex show as done
 *  - linear=false — only the active step is highlighted (free order)
 *  - clickable=true — click any step to jump; emits activeIndexChange
 */
@Component({
  selector: 'app-step-indicator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }

    .step {
      list-style: none;
      display: flex;
      align-items: flex-start;
      margin: 0;
      padding: 4px 0;
    }

    .step__item {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      /* per-state accent color */
      --c: #9aa3af;
    }
    .step__item[data-state="done"]    { --c: var(--dad-success, #2e7d32); }
    .step__item[data-state="active"]  { --c: var(--dad-primary, #003878); }
    .step__item[data-state="error"]   { --c: var(--dad-error, #ba1a1a); }
    .step__item[data-state="pending"] { --c: #9aa3af; }

    /* ── Rail row: left line · bullet · right line ── */
    .step__rail {
      display: flex;
      align-items: center;
      width: 100%;
    }

    .step__line {
      flex: 1 1 0;
      height: 4px;
      /* overlap 1px under the bullet on both sides → connector meets seamlessly */
      margin: 0 -1px;
      background: var(--dad-outline-variant, #c2c6d3);
    }
    .step__line--filled { background: var(--dad-success, #2e7d32); }
    .step__line--hidden { visibility: hidden; }

    /* ── Bullet ── */
    .step__bullet {
      position: relative;
      z-index: 1;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      margin: 0;
      border-radius: 9999px;
      border: 2px solid var(--c);
      background: #ffffff;
      color: var(--c);
      font-family: var(--dad-font-family);
      font-size: 15px;
      font-weight: 700;
      line-height: 1;
      box-shadow: none;
      transition: background 0.18s, color 0.18s, border-color 0.18s;
    }
    .step__bullet i { font-size: 16px; line-height: 1; }

    /* Pending — white fill + blue border */
    .step__item[data-state="pending"] .step__bullet {
      background: #ffffff;
      border-color: var(--dad-primary, #003878);
      color: var(--dad-primary, #003878);
    }

    /* Filled bullets (done / active / error) — solid accent fill */
    .step__item[data-state="done"]   .step__bullet,
    .step__item[data-state="active"] .step__bullet,
    .step__item[data-state="error"]  .step__bullet {
      background: var(--c);
      color: #ffffff;
    }
    /* Active — solid fill, no shadow halo */
    .step__item[data-state="active"] .step__bullet {
      box-shadow: none;
    }

    /* ── Text ── */
    .step__text {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      text-align: center;
      padding: 0 4px;
    }
    .step__label {
      font-family: var(--dad-font-family);
      font-size: 13px;
      font-weight: 600;
      line-height: 1.3;
      color: var(--dad-on-surface-variant, #424751);
    }
    .step__item[data-state="active"] .step__label { color: var(--dad-primary, #003878); font-weight: 800; }
    .step__item[data-state="pending"] .step__label { color: #9aa3af; }

    /* Clickable / free navigation */
    .step__trigger {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      width: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      font: inherit;
      color: inherit;
      cursor: pointer;
      text-align: center;
    }
    .step__trigger:disabled {
      cursor: not-allowed;
      opacity: 0.45;
    }
    .step__item--clickable:not([data-state="active"]) .step__trigger:hover .step__bullet {
      background: rgba(0, 56, 120, 0.06);
    }
    .step__item--clickable:not([data-state="active"]) .step__trigger:hover .step__label {
      color: var(--dad-primary, #003878);
    }
    .step__item--clickable[data-state="active"] .step__trigger {
      cursor: default;
    }

    /* Status caption (status variant only) */
    .step__status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 1px 8px;
      border-radius: 9999px;
      font-family: var(--dad-font-family);
      font-size: 11px;
      font-weight: 700;
      line-height: 16px;
      color: var(--c);
      background: color-mix(in srgb, var(--c) 12%, transparent);
    }

    @media (max-width: 640px) {
      .step__label { font-size: 12px; }
      .step__bullet { width: 34px; height: 34px; font-size: 14px; }
    }
  `],
  template: `
    <ol class="step" [class.step--free]="!linear">
      @for (step of steps; track $index) {
        <li
          class="step__item"
          [class.step__item--clickable]="clickable"
          [attr.data-state]="getStepState($index)"
        >
          @if (clickable) {
            <button
              type="button"
              class="step__trigger"
              [disabled]="isStepDisabled($index)"
              [attr.aria-current]="getStepState($index) === 'active' ? 'step' : null"
              [attr.aria-label]="'ขั้นตอน ' + ($index + 1) + ': ' + step.label"
              (click)="selectStep($index)"
            >
              <ng-container *ngTemplateOutlet="stepBody; context: { index: $index, step: step, first: $first, last: $last }" />
            </button>
          } @else {
            <ng-container *ngTemplateOutlet="stepBody; context: { index: $index, step: step, first: $first, last: $last }" />
          }
        </li>
      }
    </ol>

    <ng-template #stepBody let-index="index" let-step="step" let-first="first" let-last="last">
      <div class="step__rail">
        <span
          class="step__line step__line--left"
          [class.step__line--filled]="isLeftConnectorFilled(index)"
          [class.step__line--hidden]="first"
        ></span>

        <span class="step__bullet" [class.step__bullet--empty]="getBulletContent(index) === 'none' && !(variant === 'number' && linear && getStepState(index) === 'done')">
          @switch (variant) {
            @case ('icon') {
              <i [class]="getBulletIconClass(index)"></i>
            }
            @case ('status') {
              <i [class]="getBulletIconClass(index)"></i>
            }
            @default {
              @switch (getBulletContent(index)) {
                @case ('none') {
                  @if (linear && getStepState(index) === 'done') {
                    <i class="pi pi-check"></i>
                  }
                }
                @case ('icon') {
                  @if (linear && getStepState(index) === 'done') {
                    <i class="pi pi-check"></i>
                  } @else {
                    <i [class]="getStepIconClass(index)"></i>
                  }
                }
                @default {
                  @if (getStepState(index) === 'done') {
                    <i class="pi pi-check"></i>
                  } @else {
                    {{ index + 1 }}
                  }
                }
              }
            }
          }
        </span>

        <span
          class="step__line step__line--right"
          [class.step__line--filled]="isRightConnectorFilled(index)"
          [class.step__line--hidden]="last"
        ></span>
      </div>

      <div class="step__text">
        <span class="step__label">{{ step.label }}</span>
        @if (variant === 'status') {
          <span class="step__status">
            <i [class]="getStatusDotIconClass(getStepState(index))" style="font-size:9px"></i>
            {{ getStatusLabel(getStepState(index)) }}
          </span>
        }
      </div>
    </ng-template>
  `,
})
export class StepIndicatorComponent {
  @Input() steps: StepItem[] = [];
  @Input() activeIndex = 0;
  @Input() variant: StepVariant = 'number';
  /** false = no enforced order — show only the active step */
  @Input() linear = true;
  /** true = click a step to change activeIndex */
  @Input() clickable = false;
  @Output() activeIndexChange = new EventEmitter<number>();

  selectStep(index: number): void {
    if (!this.clickable || this.isStepDisabled(index) || index === this.activeIndex) return;
    this.activeIndexChange.emit(index);
  }

  isStepDisabled(index: number): boolean {
    return this.steps[index]?.disabled === true;
  }

  /** Circle content for variant 'number' (per step) */
  getBulletContent(index: number): StepBulletContent {
    const step = this.steps[index];
    if (step?.bulletContent) return step.bulletContent;
    if (step?.icon) return 'icon';
    return 'number';
  }

  getStepIconClass(index: number): string {
    return this.steps[index]?.icon ?? 'pi pi-circle';
  }

  /** Resolve visual state from variant, linear mode, and activeIndex */
  getStepState(index: number): StepStatus {
    if (this.variant === 'status') {
      return this.steps[index]?.status ?? 'pending';
    }
    if (!this.linear) {
      return index === this.activeIndex ? 'active' : 'pending';
    }
    if (index < this.activeIndex) return 'done';
    if (index === this.activeIndex) return 'active';
    return 'pending';
  }

  /** Icon inside the circle for 'icon' / 'status' variants */
  getBulletIconClass(index: number): string {
    const state = this.getStepState(index);
    if (this.variant === 'icon') {
      return state === 'done' ? 'pi pi-check' : (this.steps[index]?.icon ?? 'pi pi-circle');
    }
    switch (state) {
      case 'done': return 'pi pi-check';
      case 'error': return 'pi pi-times';
      case 'active': return 'pi pi-spin pi-spinner';
      default: return 'pi pi-clock';
    }
  }

  getStatusDotIconClass(state: StepStatus): string {
    switch (state) {
      case 'done': return 'pi pi-check-circle';
      case 'error': return 'pi pi-exclamation-circle';
      case 'active': return 'pi pi-spin pi-spinner';
      default: return 'pi pi-circle';
    }
  }

  getStatusLabel(state: StepStatus): string {
    switch (state) {
      case 'done': return 'สำเร็จ';
      case 'active': return 'กำลังดำเนินการ';
      case 'error': return 'ผิดพลาด';
      default: return 'รอดำเนินการ';
    }
  }

  isRightConnectorFilled(index: number): boolean {
    if (!this.linear || this.variant === 'status') return false;
    return this.getStepState(index) === 'done';
  }

  isLeftConnectorFilled(index: number): boolean {
    if (!this.linear || this.variant === 'status') return false;
    return index > 0 && this.getStepState(index - 1) === 'done';
  }
}
