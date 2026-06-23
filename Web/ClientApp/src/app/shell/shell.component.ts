import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { LayoutService } from '../core/layout/layout.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, FooterComponent],
  template: `
    <div class="dad-shell">
      <app-header />
      <div class="dad-shell__content">
        <div class="dad-shell__main-row" [class.dad-shell__main-row--rail]="sidebarCollapsed()">
          <app-sidebar />
          <main class="dad-shell__main">
            <router-outlet />
          </main>
        </div>
      </div>
      <app-footer />
    </div>
  `,
})
export class ShellComponent {
  private readonly layout = inject(LayoutService);
  readonly sidebarCollapsed = this.layout.sidebarCollapsed;
}
