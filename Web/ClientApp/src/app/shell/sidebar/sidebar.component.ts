import { Component, ChangeDetectionStrategy, inject, OnInit, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavigationMenuService } from '../../core/navigation/navigation-menu.service';
import { SidebarMenuNode } from '../../core/navigation/navigation-menu.model';
import { FavoritesService } from '../../core/navigation/favorites.service';
import { LayoutService } from '../../core/layout/layout.service';

type SidebarTab = 'main' | 'fav';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  host: { '[class.is-collapsed]': 'collapsed()' },
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      align-self: stretch;     /* เต็มสูงพื้นที่ content (fixed shell) */
      width: 280px;
      min-height: 0;
      transition: width 0.2s ease;
    }
    :host(.is-collapsed) { width: 60px; }

    /* Mobile: off-canvas drawer (overlay) */
    @media (max-width: 767px) {
      :host {
        position: fixed;
        top: 0;
        left: 0;
        width: 280px;
        height: 100vh;
        z-index: 1000;
        transform: translateX(-100%);
        transition: transform 0.25s ease;
        box-shadow: 2px 0 16px rgba(0, 0, 0, 0.18);
      }
      :host(.is-collapsed) { width: 280px; }   /* ไม่ใช้ rail บนมือถือ */
      :host-context(.dad-shell--drawer-open) { transform: translateX(0); }
    }
  `],
  template: `
    <aside class="dad-sidebar" [class.dad-sidebar--collapsed]="collapsed()">
      <div class="dad-sidebar__portal">
        <div class="dad-sidebar__portal-grid">
          <img
            src="images/building-library.svg"
            alt=""
            class="dad-sidebar__portal-icon"
            aria-hidden="true"
          />
          <span class="dad-sidebar__portal-title">พอร์ทัลสมาชิก</span>
          <p class="dad-sidebar__portal-sub">บริการเช่าพื้นที่อย่างเป็นทางการ</p>
        </div>
      </div>

      <!-- Top nav (ย้ายมาจาก header) — เฉพาะมือถือ -->
      @if (isMobile()) {
        <div class="dad-sidebar__mobile-nav">
          @for (m of topMenus; track m.menuCode) {
            <a
              [routerLink]="m.routePath || '/'"
              (click)="onNavClick()"
              class="dad-sidebar__mobile-nav-item"
            >{{ m.menuName }}</a>
          }
        </div>
      }

      <!-- Tabs: เมนูหลัก / รายการโปรด (ซ่อนตอน rail) -->
      @if (!collapsed()) {
        <div class="dad-sidebar__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="dad-sidebar__tab"
            [class.dad-sidebar__tab--active]="activeTab === 'main'"
            [attr.aria-selected]="activeTab === 'main'"
            (click)="activeTab = 'main'"
          >
            <i class="pi pi-th-large dad-sidebar__tab-icon" aria-hidden="true"></i>
            <span>เมนูหลัก</span>
          </button>
          <button
            type="button"
            role="tab"
            class="dad-sidebar__tab"
            [class.dad-sidebar__tab--active]="activeTab === 'fav'"
            [attr.aria-selected]="activeTab === 'fav'"
            (click)="activeTab = 'fav'"
          >
            <i class="pi pi-star dad-sidebar__tab-icon" aria-hidden="true"></i>
            <span>รายการโปรด</span>
          </button>
        </div>
      }

      <nav class="dad-sidebar__nav" aria-label="เมนูด้านข้าง">
        <!-- ── รายการโปรด ── -->
        @if (activeTab === 'fav' && !collapsed()) {
          @for (item of favoriteItems(); track item.menuCode) {
            <div class="dad-sidebar__group">
              <a
                [routerLink]="item.routePath || '/'"
                (click)="onNavClick()"
                [class.dad-sidebar__nav-item--active]="isActive(item.routePath)"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--child"
              >
                <span class="dad-sidebar__nav-label dad-sidebar__nav-label--child">{{ item.menuName }}</span>
                <button
                  type="button"
                  class="dad-sidebar__fav dad-sidebar__fav--on"
                  title="เอาออกจากรายการโปรด"
                  (click)="toggleFav(item.routePath, $event)"
                >
                  <i class="pi pi-star-fill"></i>
                </button>
              </a>
            </div>
          } @empty {
            <p class="dad-sidebar__empty">ยังไม่มีรายการโปรด<br />กดดาวที่เมนูเพื่อเพิ่ม</p>
          }
        }

        <!-- ── เมนูหลัก ── -->
        @if (activeTab === 'main' || collapsed()) {
        @for (node of menuTree; track node.menuCode) {
          @if (node.children.length) {
            <div class="dad-sidebar__group">
              <button
                type="button"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--parent"
                [attr.aria-expanded]="isExpanded(node.menuCode)"
                [attr.title]="collapsed() ? node.menuName : null"
                (click)="toggleParent(node.menuCode)"
              >
                @if (node.menuIcon) {
                  <span class="dad-sidebar__icon-slot" aria-hidden="true">
                    <i [class]="node.menuIcon + ' dad-sidebar__nav-icon'"></i>
                  </span>
                }
                <span class="dad-sidebar__nav-label dad-sidebar__nav-label--grow">{{ node.menuName }}</span>
                <i
                  class="pi dad-sidebar__chevron"
                  [class.pi-chevron-down]="isExpanded(node.menuCode)"
                  [class.pi-chevron-right]="!isExpanded(node.menuCode)"
                  aria-hidden="true"
                ></i>
              </button>

              @if (isExpanded(node.menuCode)) {
                @for (child of node.children; track child.menuCode) {
                  <a
                    [routerLink]="child.routePath || '/'"
                    (click)="onNavClick()"
                    [class.dad-sidebar__nav-item--active]="isActive(child.routePath)"
                    class="dad-sidebar__nav-item dad-sidebar__nav-item--child"
                  >
                    <span class="dad-sidebar__bullet-slot" aria-hidden="true">
                      <span class="dad-sidebar__bullet"></span>
                    </span>
                    <span class="dad-sidebar__nav-label dad-sidebar__nav-label--child">{{ child.menuName }}</span>
                    <button
                      type="button"
                      class="dad-sidebar__fav"
                      [class.dad-sidebar__fav--on]="isFav(child.routePath)"
                      [title]="isFav(child.routePath) ? 'เอาออกจากรายการโปรด' : 'เพิ่มเป็นรายการโปรด'"
                      (click)="toggleFav(child.routePath, $event)"
                    >
                      <i class="pi" [class.pi-star-fill]="isFav(child.routePath)" [class.pi-star]="!isFav(child.routePath)"></i>
                    </button>
                  </a>
                }
              }

              <!-- Flyout (rail/collapsed hover) — แสดงเฉพาะรายการลูก ไม่แสดงหัวเมนูหลัก -->
              <div class="dad-sidebar__flyout" role="menu">
                @for (child of node.children; track child.menuCode) {
                  <a
                    [routerLink]="child.routePath || '/'"
                    [class.dad-sidebar__flyout-item--active]="isActive(child.routePath)"
                    class="dad-sidebar__flyout-item"
                    role="menuitem"
                  >{{ child.menuName }}</a>
                }
              </div>
            </div>
          } @else {
            <div class="dad-sidebar__group">
              <a
                [routerLink]="node.routePath || '/'"
                (click)="onNavClick()"
                [class.dad-sidebar__nav-item--active]="isActive(node.routePath)"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--link"
                [class.dad-sidebar__nav-item--pwd]="node.menuCode === 'EREMT07'"
                [attr.title]="collapsed() ? node.menuName : null"
              >
                @if (node.menuIcon) {
                  <span class="dad-sidebar__icon-slot" aria-hidden="true">
                    <i [class]="node.menuIcon + ' dad-sidebar__nav-icon'"></i>
                  </span>
                }
                <span class="dad-sidebar__nav-label">{{ node.menuName }}</span>
                <button
                  type="button"
                  class="dad-sidebar__fav"
                  [class.dad-sidebar__fav--on]="isFav(node.routePath)"
                  [title]="isFav(node.routePath) ? 'เอาออกจากรายการโปรด' : 'เพิ่มเป็นรายการโปรด'"
                  (click)="toggleFav(node.routePath, $event)"
                >
                  <i class="pi" [class.pi-star-fill]="isFav(node.routePath)" [class.pi-star]="!isFav(node.routePath)"></i>
                </button>
              </a>

              <!-- Flyout label — แสดงเฉพาะตอน rail (collapsed) เมื่อ hover -->
              <div class="dad-sidebar__flyout dad-sidebar__flyout--label" role="tooltip">
                <span class="dad-sidebar__flyout-title">{{ node.menuName }}</span>
              </div>
            </div>
          }
        }
        }
      </nav>
    </aside>
  `,
})
export class SidebarComponent implements OnInit {
  private readonly navMenu = inject(NavigationMenuService);
  private readonly router = inject(Router);
  private readonly layout = inject(LayoutService);
  private readonly favorites = inject(FavoritesService);
  private readonly destroyRef = inject(DestroyRef);

  readonly collapsed = this.layout.sidebarCollapsed;
  readonly isMobile = this.layout.isMobile;

  menuTree: SidebarMenuNode[] = this.navMenu.getSidebarTree();
  topMenus = this.navMenu.getTopMenus();
  private readonly collapsedParents = new Set<string>();
  activeTab: SidebarTab = 'main';
  activeRoutePath = '';

  ngOnInit(): void {
    try {
      this.computeActive(this.router.url);
      this.initCollapsedState();
      this.router.events
        .pipe(
          filter((e): e is NavigationEnd => e instanceof NavigationEnd),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe(e => this.computeActive(e.urlAfterRedirects));
    } catch (error) {
      console.error('[SidebarComponent] ngOnInit error:', error);
    }
  }

  onNavClick(): void {
    if (this.layout.isMobile()) this.layout.closeDrawer();
  }

  // ── favorites ──
  isFav(routePath?: string): boolean {
    return this.favorites.isFavorite(routePath);
  }

  toggleFav(routePath: string | undefined, ev: Event): void {
    ev.preventDefault();
    ev.stopPropagation();
    this.favorites.toggle(routePath);
  }

  favoriteItems(): SidebarMenuNode[] {
    const flat: SidebarMenuNode[] = [];
    const walk = (nodes: SidebarMenuNode[]): void => {
      for (const n of nodes) {
        if (n.routePath && this.favorites.isFavorite(n.routePath)) flat.push(n);
        if (n.children?.length) walk(n.children);
      }
    };
    walk(this.menuTree);
    return flat;
  }

  // ── active state (longest-prefix) ──
  private allRoutePaths(): string[] {
    const paths: string[] = [];
    const walk = (nodes: SidebarMenuNode[]): void => {
      for (const n of nodes) {
        if (n.routePath) paths.push(n.routePath);
        if (n.children?.length) walk(n.children);
      }
    };
    walk(this.menuTree);
    return paths;
  }

  private computeActive(url: string): void {
    const clean = (url || '').split('?')[0].split('#')[0];
    let best = '';
    for (const p of this.allRoutePaths()) {
      if (p === '/') continue;
      if ((clean === p || clean.startsWith(p + '/')) && p.length > best.length) {
        best = p;
      }
    }
    if (!best && clean === '/') best = '/';
    this.activeRoutePath = best;
  }

  isActive(routePath?: string): boolean {
    return !!routePath && routePath === this.activeRoutePath;
  }

  private initCollapsedState(): void {
    try {
      const currentUrl = this.router.url.split('?')[0];

      for (const node of this.menuTree) {
        if (!node.children.length) {
          continue;
        }

        const hasActiveChild = node.children.some(
          child => child.routePath && currentUrl.startsWith(child.routePath)
        );

        if (!hasActiveChild) {
          this.collapsedParents.add(node.menuCode);
        }
      }
    } catch (error) {
      console.error('[SidebarComponent] initCollapsedState error:', error);
    }
  }

  toggleParent(menuCode: string): void {
    try {
      if (this.collapsedParents.has(menuCode)) {
        this.collapsedParents.delete(menuCode);
      } else {
        this.collapsedParents.add(menuCode);
      }
    } catch (error) {
      console.error('[SidebarComponent] toggleParent error:', error);
    }
  }

  isExpanded(menuCode: string): boolean {
    try {
      return !this.collapsedParents.has(menuCode);
    } catch (error) {
      console.error('[SidebarComponent] isExpanded error:', error);
      return false;
    }
  }
}
