import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LayoutService } from '../core/layout/layout.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="dad-shell"
      [class.dad-shell--drawer-open]="drawerOpen()"
      [class.dad-shell--sidebar-rail]="sidebarCollapsed() && !isMobile()">
      <app-header />
      <div class="dad-shell__content">
        <div class="dad-shell__main-row" [class.dad-shell__main-row--rail]="sidebarCollapsed()">
          <app-sidebar />
          <main class="dad-shell__main">
            <router-outlet />
          </main>
        </div>
      </div>

      @if (isMobile() && drawerOpen()) {
        <div class="dad-shell__backdrop" (click)="closeDrawer()" aria-hidden="true"></div>
      }
    </div>
  `,
})
export class ShellComponent {
  private readonly layout = inject(LayoutService);
  readonly sidebarCollapsed = this.layout.sidebarCollapsed;
  readonly isMobile = this.layout.isMobile;
  readonly drawerOpen = this.layout.drawerOpen;

  closeDrawer(): void {
    this.layout.closeDrawer();
  }
}
