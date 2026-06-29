import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { AuthService } from '../../core/authentication/auth.service';
import { NavigationMenuService } from '../../core/navigation/navigation-menu.service';
import { LayoutService } from '../../core/layout/layout.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AvatarModule, MenuModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // display:contents → makes .dad-top-header a direct child of .dad-shell so position:sticky actually works
  styles: [`:host { display: contents; }`],
  template: `
    <header class="dad-top-header">
      <div class="dad-top-header__inner">
        <div class="dad-top-header__brand">
          <button
            type="button"
            class="dad-top-header__icon-btn dad-top-header__menu-toggle"
            [attr.aria-pressed]="sidebarCollapsed()"
            [title]="sidebarCollapsed() ? 'ขยายเมนู' : 'ย่อเมนู'"
            aria-label="เปิด-ปิดเมนูด้านข้าง"
            (click)="toggleSidebar()"
          >
            <i class="pi pi-bars"></i>
          </button>
          <div class="dad-top-header__logo-wrap">
            <img src="images/logo.png" alt="DAD Logo" class="dad-top-header__logo" />
          </div>
          <h1 class="dad-top-header__title">ศูนย์ราชการฯ พารวย</h1>
        </div>

        <nav class="dad-top-header__nav" aria-label="เมนูหลัก">
          @for (item of topMenus; track item.menuCode) {
            <a
              [routerLink]="item.routePath || '/'"
              routerLinkActive="dad-top-header__link--active"
              [routerLinkActiveOptions]="{ exact: item.routePath === '/' }"
              class="dad-top-header__link"
            >
              @if (item.menuIcon) {
                <i [class]="item.menuIcon" class="dad-top-header__link-icon" aria-hidden="true"></i>
              }
              <span class="dad-top-header__link-label">{{ item.menuName }}</span>
            </a>
          }
        </nav>

        <div class="dad-top-header__actions">
          <div class="dad-top-header__actions-group">
            <button
              type="button"
              class="dad-top-header__icon-btn"
              title="การแจ้งเตือน"
              aria-label="การแจ้งเตือน"
            >
              <i class="pi pi-bell"></i>
            </button>

            <button type="button" class="dad-top-header__user" (click)="userMenu.toggle($event)">
              <p-avatar label="ส" styleClass="dad-top-header__avatar" shape="circle" />
              <span class="dad-top-header__username">สมชาย ไทย</span>
            </button>
            <p-menu #userMenu [model]="userMenuItems" [popup]="true" appendTo="body" />
          </div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly navMenu = inject(NavigationMenuService);
  private readonly layout = inject(LayoutService);

  readonly sidebarCollapsed = this.layout.sidebarCollapsed;

  topMenus = this.navMenu.getTopMenus();
  username = this.auth.getUsername() ?? 'สมชาย ไทย';

  userMenuItems: MenuItem[] = [
    { label: 'โปรไฟล์', icon: 'pi pi-user' },
    { separator: true },
    { label: 'ออกจากระบบ', icon: 'pi pi-sign-out', command: () => this.logout() },
  ];

  ngOnInit(): void {
    try {
      // no-op
    } catch (error) {
      console.error('[HeaderComponent] ngOnInit error:', error);
    }
  }

  toggleSidebar(): void {
    try {
      this.layout.toggleSidebar();
    } catch (error) {
      console.error('[HeaderComponent] toggleSidebar error:', error);
    }
  }

  logout(): void {
    try {
      this.auth.logout();
    } catch (error) {
      console.error('[HeaderComponent] logout error:', error);
    }
  }
}
