import { Component, ChangeDetectionStrategy, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FavoritesService } from '../../../core/navigation/favorites.service';


@Component({
  selector: 'app-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ButtonModule],
  styles: [`
    :host {
      display: block;
      position: sticky;
      top: var(--dad-toolbar-top, 0);
      z-index: var(--z-toolbar);
      margin-left: calc(-1 * var(--dad-content-pad, 0px));
      margin-right: calc(-1 * var(--dad-content-pad, 0px));
      margin-top: calc(-1 * var(--dad-content-top, 16px));
    }
    .toolbar {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      background: #ffffff;
      border-bottom: 1px solid #dce4ea;
      box-shadow: 0 2px 6px -2px rgba(0, 0, 0, 0.08);
      padding: 10px var(--dad-content-pad, 24px);
      margin-bottom: 16px;
    }
    /* Page title now lives in this single sticky bar (was a separate page-header). */
    .toolbar__title {
      margin: 0;
      font-size: 20px;        /* spec: Page Title 20px / Bold(700) / line-height 1.2 */
      font-weight: 700;
      line-height: 1.2;
      color: #003878;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .toolbar__fav {
      border: 0;
      background: transparent;
      padding: 4px;
      line-height: 1;
      color: #94a3b8;         /* spec: Favorite default */
      cursor: pointer;
      flex-shrink: 0;
    }
    .toolbar__fav:hover,
    .toolbar__fav--on { color: #ffd700; }   /* spec: Favorite active */
    .toolbar__fav i { font-size: 20px; }
    .spacer { flex: 1; }
  `],
  template: `
    <div class="toolbar">
      @if (showBack) {
        <p-button [label]="backLabel" [icon]="backIcon" [outlined]="true"
          severity="secondary" (onClick)="goBack()" />
      }
      @if (title) {
        <h1 class="toolbar__title">{{ title }}</h1>
        @if (showFavorite) {
          <button
            type="button"
            class="toolbar__fav"
            [class.toolbar__fav--on]="isFavorite"
            [title]="isFavorite ? 'เอาออกจากรายการโปรด' : 'บันทึกรายการโปรด'"
            aria-label="บันทึกรายการโปรด"
            (click)="onFavoriteClick()">
            <i class="pi" [class.pi-star-fill]="isFavorite" [class.pi-star]="!isFavorite" aria-hidden="true"></i>
          </button>
        }
      }
      <div class="spacer"></div>
      <ng-content />
    </div>
  `,
})
export class ToolbarComponent {
  @Input() backPath = '';
  @Input() backLabel = '';
  @Input() backIcon = 'pi pi-undo';
  @Input() showBack = true;
  /** Page title shown in the sticky bar */
  @Input() title = '';
  /** Show the favorite star next to the title */
  @Input() showFavorite = false;
  /** Override the favorite key (defaults to the current route) */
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
      console.error('ToolbarComponent.onFavoriteClick failed', error);
    }
  }

  goBack(): void {
    if (this.backPath) this.router.navigate([this.backPath]);
    else window.history.back();
  }
}
