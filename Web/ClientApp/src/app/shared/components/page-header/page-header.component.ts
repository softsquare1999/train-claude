import { Component, ChangeDetectionStrategy, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FavoritesService } from '../../../core/navigation/favorites.service';


@Component({
  selector: 'app-page-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  styles: [`
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 8px 0;
    }
    .page-header--spaced { margin-bottom: 4px; }
    .page-header__title-row {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .page-header__heading {
      display: inline-flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .page-header__title {
      margin: 0;
      font-size: 20px;        /* spec: Page Title 20px / Bold(700) / line-height 1.2 */
      font-weight: 700;
      color: var(--dad-primary);
      line-height: 1.2;
    }
    .page-header__subtitle {
      margin: 0;
      font-size: 14px;
      color: var(--dad-on-surface-variant);
      line-height: 1.2;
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
    .page-header__favorite:hover { color: #ffd700; }
    .page-header__favorite--on { color: #ffd700; }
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
      <div class="page-header__heading">
        <div class="page-header__title-row">
          <h1 class="page-header__title">{{ title }}</h1>
          @if (showFavorite) {
            <button
              type="button"
              class="page-header__favorite"
              [class.page-header__favorite--on]="isFavorite"
              [title]="isFavorite ? 'เอาออกจากรายการโปรด' : 'บันทึกรายการโปรด'"
              aria-label="บันทึกรายการโปรด"
              (click)="onFavoriteClick()">
              <i class="pi" [class.pi-star-fill]="isFavorite" [class.pi-star]="!isFavorite" aria-hidden="true"></i>
            </button>
          }
        </div>
        @if (subtitle) { <p class="page-header__subtitle">{{ subtitle }}</p> }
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
  /** Optional muted line under the title */
  @Input() subtitle = '';
  /** Show the favorite star button */
  @Input() showFavorite = false;
  /** Show the right-side button area */
  @Input() showActions = true;
  /** Add bottom spacing */
  @Input() spaced = true;
  @Input() favoriteKey = '';

  private readonly router = inject(Router);
  private readonly favorites = inject(FavoritesService);

  private get favKey(): string {
    return this.favoriteKey || this.router.url.split('?')[0].split('#')[0];
  }

  get isFavorite(): boolean {
    return this.favorites.isFavorite(this.favKey);
  }

  onFavoriteClick(): void {
    try {
      this.favorites.toggle(this.favKey);
    } catch (error) {
      console.error('PageHeaderComponent.onFavoriteClick failed', error);
    }
  }
}
