import {
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { AuthService } from '../../core/authentication/auth.service';
import { NavigationMenuService } from '../../core/navigation/navigation-menu.service';
import { I18nService, SupportedLanguage } from '../../core/i18n/i18n.service';
import { LayoutService } from '../../core/layout/layout.service';

interface LangOption {
  code: SupportedLanguage;
  label: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AvatarModule, MenuModule],
  // display:contents → .dad-top-header เป็นลูกตรงของ .dad-shell เพื่อให้ position:sticky เกาะได้จริง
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
              {{ item.menuName }}
            </a>
          }
        </nav>

        <div class="dad-top-header__actions">
          <div class="dad-lang-switcher" #langSwitcher>
            <button
              type="button"
              class="dad-lang-switcher__trigger"
              title="เปลี่ยนภาษา"
              aria-label="เปลี่ยนภาษา"
              aria-haspopup="listbox"
              [attr.aria-expanded]="langPanelOpen"
              (click)="toggleLangPanel($event)"
            >
              <i class="pi pi-globe dad-lang-switcher__globe" aria-hidden="true"></i>
              <span class="dad-lang-switcher__label">{{ currentLangOption.label }}</span>
              <i class="pi pi-chevron-down dad-lang-switcher__chevron" aria-hidden="true"></i>
            </button>

            @if (langPanelOpen) {
              <div class="dad-lang-switcher__panel" role="listbox" aria-label="เลือกภาษา">
                @for (opt of langOptions; track opt.code) {
                  <button
                    type="button"
                    role="option"
                    class="dad-lang-switcher__option"
                    [class.dad-lang-switcher__option--active]="currentLang === opt.code"
                    [attr.aria-selected]="currentLang === opt.code"
                    (click)="selectLanguage(opt.code)"
                  >
                    <span>{{ opt.label }}</span>
                  </button>
                }
              </div>
            }
          </div>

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
            <p-menu #userMenu [model]="userMenuItems" [popup]="true" />
          </div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent implements OnInit {
  @ViewChild('langSwitcher') langSwitcherRef?: ElementRef<HTMLElement>;

  private readonly auth = inject(AuthService);
  private readonly navMenu = inject(NavigationMenuService);
  private readonly i18n = inject(I18nService);
  private readonly layout = inject(LayoutService);

  readonly sidebarCollapsed = this.layout.sidebarCollapsed;

  topMenus = this.navMenu.getTopMenus();
  username = this.auth.getUsername() ?? 'สมชาย ไทย';
  langPanelOpen = false;

  readonly langOptions: LangOption[] = [
    { code: 'th', label: 'ไทย' },
    { code: 'en', label: 'English' },
  ];

  userMenuItems: MenuItem[] = [
    { label: 'โปรไฟล์', icon: 'pi pi-user' },
    { separator: true },
    { label: 'ออกจากระบบ', icon: 'pi pi-sign-out', command: () => this.logout() },
  ];

  get currentLang(): SupportedLanguage {
    try {
      return this.i18n.currentLang();
    } catch {
      return 'th';
    }
  }

  get currentLangOption(): LangOption {
    try {
      return this.langOptions.find(o => o.code === this.currentLang) ?? this.langOptions[0];
    } catch {
      return this.langOptions[0];
    }
  }

  ngOnInit(): void {
    try {
      // no-op — lang state from I18nService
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

  toggleLangPanel(event: Event): void {
    try {
      event.stopPropagation();
      this.langPanelOpen = !this.langPanelOpen;
    } catch (error) {
      console.error('[HeaderComponent] toggleLangPanel error:', error);
    }
  }

  selectLanguage(lang: SupportedLanguage): void {
    try {
      this.i18n.switchLanguage(lang);
      this.langPanelOpen = false;
    } catch (error) {
      console.error('[HeaderComponent] selectLanguage error:', error);
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    try {
      if (!this.langPanelOpen) {
        return;
      }
      const root = this.langSwitcherRef?.nativeElement;
      if (root && !root.contains(event.target as Node)) {
        this.langPanelOpen = false;
      }
    } catch (error) {
      console.error('[HeaderComponent] onDocumentClick error:', error);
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
