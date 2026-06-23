import { Component, Input } from '@angular/core';

/**
 * app-page-header — หัวข้อหน้า (ข้อความ + ดาวรายการโปรด)
 * - `title` ข้อความหัวข้อ
 * - `showFavorite` แสดงปุ่มดาว (UI เท่านั้น — logic บันทึกโปรดทำภายหลัง)
 * - `showActions` ซ่อน/แสดงโซนปุ่มด้านขวา (ผ่าน <ng-content>)
 * - `spaced` มีระยะห่างด้านล่าง
 */
@Component({
  selector: 'app-page-header',
  standalone: true,
  host: { class: 'block' },
  styles: [`
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .page-header--spaced { margin-bottom: 4px; }
    .page-header__title-row {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .page-header__title {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      color: #003878;
      line-height: 1.3;
    }
    .page-header__favorite {
      border: 0;
      background: transparent;
      padding: 4px;
      line-height: 1;
      color: #94a3b8;
      cursor: pointer;
      flex-shrink: 0;
    }
    .page-header__favorite:hover { color: #f59e0b; }
    .page-header__favorite i { font-size: 20px; }
    .page-header__actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
  `],
  template: `
    <div class="page-header" [class.page-header--spaced]="spaced">
      <div class="page-header__title-row">
        <h1 class="page-header__title">{{ title }}</h1>
        @if (showFavorite) {
          <button
            type="button"
            class="page-header__favorite"
            title="บันทึกรายการโปรด"
            aria-label="บันทึกรายการโปรด"
            (click)="onFavoriteClick()">
            <i class="pi pi-star" aria-hidden="true"></i>
          </button>
        }
      </div>
      @if (showActions) {
        <div class="page-header__actions">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class PageHeaderComponent {
  @Input() title = '';
  /** แสดงปุ่มดาวรายการโปรด (UI — ยังไม่มี logic) */
  @Input() showFavorite = false;
  /** แสดงโซนปุ่มด้านขวา */
  @Input() showActions = true;
  /** มีระยะห่างด้านล่าง */
  @Input() spaced = true;

  onFavoriteClick(): void {
    try {
      // TODO: บันทึกรายการโปรด
    } catch (error) {
      console.error('PageHeaderComponent.onFavoriteClick failed', error);
    }
  }
}
