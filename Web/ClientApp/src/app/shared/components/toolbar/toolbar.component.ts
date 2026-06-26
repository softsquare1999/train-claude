import { Component, ChangeDetectionStrategy, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';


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
    .spacer { flex: 1; }
  `],
  template: `
    <div class="toolbar">
      @if (showBack) {
        <p-button [label]="backLabel" [icon]="backIcon" [outlined]="true"
          severity="secondary" (onClick)="goBack()" />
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

  private readonly router = inject(Router);

  goBack(): void {
    if (this.backPath) this.router.navigate([this.backPath]);
    else window.history.back();
  }
}
