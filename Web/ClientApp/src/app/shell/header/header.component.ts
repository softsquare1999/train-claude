import { Component, inject, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { Overlay, OverlayModule, ConnectedPosition } from '@angular/cdk/overlay';
import { AuthService } from '../../core/authentication/auth.service';
import { NavigationMenuService } from '../../core/navigation/navigation-menu.service';
import { LayoutService } from '../../core/layout/layout.service';

/** A single header notification (mock data until the API is wired). */
interface HeaderNotification {
  id: number;
  tone: 'blue' | 'green' | 'yellow'; // blue = unread, green = done, yellow = alert
  icon: string;
  title: string;
  desc: string;
  time: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AvatarModule, OverlayModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // display:contents → makes .dad-top-header a direct child of .dad-shell so position:sticky works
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
          <!-- Notification -->
          <button
            #notifBtn
            type="button"
            class="dad-top-header__icon-btn"
            [class.dad-top-header__icon-btn--active]="notifOpen()"
            [attr.aria-expanded]="notifOpen()"
            title="การแจ้งเตือน"
            aria-label="การแจ้งเตือน"
            (click)="toggleNotif()"
          >
            <i class="pi pi-bell"></i>
            @if (unreadCount() > 0) {
              <span class="dad-top-header__badge">{{ unreadCount() }}</span>
            }
          </button>

          <span class="dad-top-header__divider" aria-hidden="true"></span>

          <!-- Profile -->
          <button
            #profileBtn
            type="button"
            class="dad-top-header__user"
            [class.dad-top-header__user--active]="profileOpen()"
            [attr.aria-expanded]="profileOpen()"
            (click)="toggleProfile()"
          >
            <p-avatar [label]="initial" styleClass="dad-top-header__avatar" shape="circle" />
            <span class="dad-top-header__username">{{ username }}</span>
            <i class="pi pi-chevron-down dad-top-header__user-caret" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>

    <!-- Notification dropdown -->
    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="notifBtn"
      [cdkConnectedOverlayOpen]="notifOpen()"
      [cdkConnectedOverlayPositions]="dropdownPositions"
      [cdkConnectedOverlayHasBackdrop]="true"
      cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
      (backdropClick)="closeMenus()"
      (detach)="closeMenus()"
    >
      <div class="dad-popover dad-notif" role="menu">
        <div class="dad-notif__head">
          <span class="dad-notif__title">การแจ้งเตือน</span>
          <button type="button" class="dad-notif__viewall">ดูทั้งหมด</button>
        </div>
        <ul class="dad-notif__list">
          @for (n of notifications; track n.id) {
            <li class="dad-notif__item" role="menuitem">
              <span class="dad-notif__dot" [class]="'dad-notif__dot--' + n.tone" aria-hidden="true"></span>
              <span class="dad-notif__icon" [class]="'dad-notif__icon--' + n.tone" aria-hidden="true">
                <i [class]="n.icon"></i>
              </span>
              <div class="dad-notif__body">
                <p class="dad-notif__item-title">{{ n.title }}</p>
                <p class="dad-notif__item-desc">{{ n.desc }}</p>
                <span class="dad-notif__time">{{ n.time }}</span>
              </div>
              <i class="pi pi-chevron-right dad-notif__chevron" aria-hidden="true"></i>
            </li>
          }
        </ul>
        <button type="button" class="dad-notif__foot">
          <i class="pi pi-cog"></i> ตั้งค่าการแจ้งเตือน
        </button>
      </div>
    </ng-template>

    <!-- Profile dropdown -->
    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="profileBtn"
      [cdkConnectedOverlayOpen]="profileOpen()"
      [cdkConnectedOverlayPositions]="dropdownPositions"
      [cdkConnectedOverlayHasBackdrop]="true"
      cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
      (backdropClick)="closeMenus()"
      (detach)="closeMenus()"
    >
      <div class="dad-popover dad-profile" role="menu">
        <div class="dad-profile__head">
          <div class="dad-profile__avatar" aria-hidden="true">{{ initial }}</div>
          <div class="dad-profile__id">
            <p class="dad-profile__name">{{ username }}</p>
            <p class="dad-profile__email">{{ email }}</p>
            <span class="dad-profile__role"><i class="pi pi-verified"></i>{{ role }}</span>
          </div>
        </div>
        <div class="dad-profile__menu">
          <button type="button" class="dad-profile__item" role="menuitem">
            <i class="pi pi-user"></i> โปรไฟล์
          </button>
          <button type="button" class="dad-profile__item" role="menuitem">
            <i class="pi pi-cog"></i> ตั้งค่าบัญชีผู้ใช้
          </button>
          <button type="button" class="dad-profile__item" role="menuitem">
            <i class="pi pi-lock"></i> เปลี่ยนรหัสผ่าน
          </button>
          <div class="dad-profile__divider" role="separator"></div>
          <button type="button" class="dad-profile__item dad-profile__item--danger" role="menuitem" (click)="logout()">
            <i class="pi pi-sign-out"></i> ออกจากระบบ
          </button>
        </div>
      </div>
    </ng-template>
  `,
})
export class HeaderComponent {
  private readonly auth = inject(AuthService);
  private readonly navMenu = inject(NavigationMenuService);
  private readonly layout = inject(LayoutService);
  private readonly overlay = inject(Overlay); // ensures CDK Overlay providers are present

  readonly sidebarCollapsed = this.layout.sidebarCollapsed;

  topMenus = this.navMenu.getTopMenus();
  username = this.auth.getUsername() ?? 'สมชาย ไทย';
  // Mock identity for the profile card — auth doesn't expose email/role yet.
  email = 'somchai.thai@example.com';
  role = 'ผู้ดูแลระบบ';

  get initial(): string {
    return this.username?.trim()?.charAt(0) || 'ส';
  }

  readonly notifOpen = signal(false);
  readonly profileOpen = signal(false);

  readonly notifications: HeaderNotification[] = [
    {
      id: 1, tone: 'blue', icon: 'pi pi-file', title: 'คำขอใหม่',
      desc: 'มีคำขอรับบริการใหม่ เลขที่ SR-2024-006', time: '5 นาทีที่แล้ว',
    },
    {
      id: 2, tone: 'green', icon: 'pi pi-check-circle', title: 'คำขอได้รับการอนุมัติ',
      desc: 'คำขอเลขที่ SR-2024-003 ได้รับการอนุมัติแล้ว', time: '1 ชั่วโมงที่แล้ว',
    },
    {
      id: 3, tone: 'yellow', icon: 'pi pi-exclamation-triangle', title: 'เอกสารใกล้หมดอายุ',
      desc: 'เอกสารแนบในคำขอเลขที่ SR-2024-002 จะหมดอายุในอีก 7 วัน', time: '3 ชั่วโมงที่แล้ว',
    },
  ];
  readonly unreadCount = computed(() => this.notifications.length);

  // Drop below the trigger, right-aligned; flip up if there isn't room.
  readonly dropdownPositions: ConnectedPosition[] = [
    { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 10 },
    { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -10 },
  ];

  toggleSidebar(): void {
    try {
      this.layout.toggleSidebar();
    } catch (error) {
      console.error('[HeaderComponent] toggleSidebar error:', error);
    }
  }

  toggleNotif(): void {
    this.profileOpen.set(false);
    this.notifOpen.update((v) => !v);
  }

  toggleProfile(): void {
    this.notifOpen.set(false);
    this.profileOpen.update((v) => !v);
  }

  closeMenus(): void {
    this.notifOpen.set(false);
    this.profileOpen.set(false);
  }

  logout(): void {
    this.closeMenus();
    try {
      this.auth.logout();
    } catch (error) {
      console.error('[HeaderComponent] logout error:', error);
    }
  }
}
