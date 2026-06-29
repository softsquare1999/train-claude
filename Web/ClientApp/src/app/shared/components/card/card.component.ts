import { Component, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }
    .card {
      background: #fff;
      border-radius: 12px;                          /* spec: card radius 12px */
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);    /* spec: card shadow */
      padding: 24px;                                /* spec: card padding 24px all sides */
      transition: padding var(--card-collapse-duration, 280ms) ease;
    }
    .card--collapsed {
      padding-top: 16px;
      padding-bottom: 16px;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 16px;        /* spec: Card Title 16px / Semi-bold(600) / line-height 1.4 */
      font-weight: 600;
      line-height: 1.4;
      margin-bottom: 16px;
      color: var(--dad-primary, #003878);
      transition: margin-bottom var(--card-collapse-duration, 280ms) ease;
    }
    .section-title--collapsed { margin-bottom: 0; }
    .section-title__text { display: inline-flex; align-items: center; gap: 4px; min-width: 0; }
    .section-title__actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      margin-left: auto;
      flex-shrink: 0;
    }
    .section-title__text i:not(.pi-chevron-down) { color: var(--dad-primary, #003878); font-size: 17px; }
    .section-title__toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      background: transparent;
      color: var(--dad-primary, #003878);
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
      width: 24px;
      height: 24px;
      margin-left: 2px;
      padding: 0;
      flex-shrink: 0;
    }
    .section-title__toggle:hover { color: #002255; }
    .section-title__toggle i {
      font-size: 14px;
      transition: transform var(--card-collapse-duration, 280ms) ease;
    }
    .section-title__toggle i.is-collapsed { transform: rotate(-90deg); }
    .card__body-wrap {
      display: grid;
      grid-template-rows: 1fr;
      grid-template-columns: minmax(0, 1fr);  /* prevent children (e.g. wide tables) from bloating the card → scroll instead */
      transition: grid-template-rows var(--card-collapse-duration, 280ms) ease;
    }
    .card__body-wrap--collapsed { grid-template-rows: 0fr; }
    .card__body-wrap--static { display: block; }
    .card__body-inner {
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }
    .card__body-wrap:not(.card__body-wrap--collapsed) .card__body-inner {
      overflow: visible;
    }
  `],
  template: `
    <div
      class="card"
      [class.card--collapsed]="collapsible && collapsed"
      [style.--card-collapse-duration.ms]="collapseDurationMs">
      @if (header) {
        <div class="section-title" [class.section-title--collapsed]="collapsible && collapsed">
          <span class="section-title__text">
            @if (icon) { <i [class]="icon"></i> }
            {{ header }}
            @if (collapsible) {
              <button
                type="button"
                class="section-title__toggle"
                (click)="toggle()"
                [attr.aria-expanded]="!collapsed"
                [title]="collapsed ? 'ขยาย' : 'ย่อ'">
                <i class="pi pi-chevron-down" [class.is-collapsed]="collapsed" aria-hidden="true"></i>
              </button>
            }
          </span>
          <div class="section-title__actions">
            <ng-content select="[cardActions]" />
          </div>
        </div>
      }
      <div
        class="card__body-wrap"
        [class.card__body-wrap--collapsed]="collapsible && collapsed"
        [class.card__body-wrap--static]="!collapsible">
        <div class="card__body-inner">
          <ng-content />
        </div>
      </div>
    </div>
  `
})
export class CardComponent {
  @Input() header = '';
  @Input() icon   = '';
  /** Enable collapse/expand button (chevron arrow at the same level as the header) */
  @Input() set collapsible(v: boolean | string) { this._collapsible = v === '' || !!v; }
  get collapsible(): boolean { return this._collapsible; }
  private _collapsible = false;
  /** Collapse/expand animation duration (ms) */
  @Input() collapseDurationMs = 280;
  /** Collapsed state (supports two-way [(collapsed)]) */
  @Input() collapsed = false;
  @Output() collapsedChange = new EventEmitter<boolean>();

  toggle(): void {
    try {
      this.collapsed = !this.collapsed;
      this.collapsedChange.emit(this.collapsed);
    } catch (error) {
      console.error('CardComponent.toggle failed', error);
    }
  }
}
