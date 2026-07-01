import { Component, inject, OnInit, DestroyRef, ChangeDetectionStrategy, signal, computed } from '@angular/core';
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
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-collapsed]': 'collapsed()' },
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      align-self: flex-start;
      position: sticky;
      /* Stick just below the sticky top-header (its full footprint incl. accent border). */
      top: var(--dad-header-h, 72px);
      height: calc(100vh - var(--dad-header-h, 72px));
      width: 280px;
      /* sidebar + hover pop-up paint above content/toolbar */
      z-index: var(--z-flyout);
      transition: width 250ms ease-in-out;
    }
    :host(.is-collapsed) {
      width: 68px;
      overflow: visible;
    }

    /* Mobile: off-canvas drawer (overlay) */
    @media (max-width: 767px) {
      :host {
        position: fixed;
        top: 0;
        left: 0;
        width: 280px;
        height: 100vh;
        z-index: var(--z-drawer);
        transform: translateX(-100%);
        transition: transform 0.25s ease;
        box-shadow: 2px 0 16px rgba(0, 0, 0, 0.18);
      }
      :host(.is-collapsed) { width: 280px; }
      :host-context(.dad-shell--drawer-open) { transform: translateX(0); }
    }

    /* Rail hover pop-up — position:fixed escapes every ancestor overflow/clip */
    .dad-rail-pop {
      position: fixed;
      z-index: 10;
      min-width: 220px;
      max-width: 260px;
      padding: 6px;
      background: #ffffff;
      border: 1px solid var(--dad-outline-variant);
      border-radius: 8px;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.12), 0 4px 6px -4px rgba(0,0,0,0.1);
      font-family: var(--dad-font-family);
    }
    /* Arrow (callout) pointing left toward the icon — border layer */
    .dad-rail-pop::before {
      content: '';
      position: absolute;
      top: 13px;
      left: -9px;
      width: 0;
      height: 0;
      border-top: 9px solid transparent;
      border-bottom: 9px solid transparent;
      border-right: 9px solid var(--dad-outline-variant);
    }
    /* Arrow fill layer (white, on top of the border layer) */
    .dad-rail-pop::after {
      content: '';
      position: absolute;
      top: 14px;
      left: -8px;
      width: 0;
      height: 0;
      border-top: 8px solid transparent;
      border-bottom: 8px solid transparent;
      border-right: 8px solid #ffffff;
    }
    .dad-rail-pop__title {
      display: block;
      padding: 6px 10px 4px;
      font-size: 13px;
      font-weight: 600;
      color: #64748b;
      white-space: nowrap;
    }
    .dad-rail-pop__item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      color: #424751;
      text-decoration: none;
      white-space: normal;
      line-height: 1.4;
    }
    /* bullet only on child items (popup with a menu heading) — menus without children have no dot */
    .dad-rail-pop__title ~ .dad-rail-pop__item::before {
      content: '';
      flex-shrink: 0;
      width: 5px;
      height: 5px;
      margin-top: 0.5em;
      border-radius: 50%;
      background: currentColor;
      opacity: 0.6;
    }
    .dad-rail-pop__item:hover {
      background: rgba(0, 102, 204, 0.08);
      color: #0066cc;
    }
    .dad-rail-pop__item--active {
      background: #0066cc;
      color: #ffffff;
    }
  `],
  template: `
    <aside class="dad-sidebar" [class.dad-sidebar--collapsed]="collapsed()">
      <div class="dad-sidebar__portal">
        <div
          class="dad-sidebar__portal-grid"
          [attr.title]="collapsed() ? 'พอร์ทัลสมาชิก' : null"
        >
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

      @if (!collapsed()) {
        <div class="dad-sidebar__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="dad-sidebar__tab"
            [class.dad-sidebar__tab--active]="activeTab() === 'main'"
            [attr.aria-selected]="activeTab() === 'main'"
            (click)="activeTab.set('main')"
          >
            <i class="pi pi-th-large dad-sidebar__tab-icon" aria-hidden="true"></i>
            <span>เมนูหลัก</span>
          </button>
          <button
            type="button"
            role="tab"
            class="dad-sidebar__tab"
            [class.dad-sidebar__tab--active]="activeTab() === 'fav'"
            [attr.aria-selected]="activeTab() === 'fav'"
            (click)="activeTab.set('fav')"
          >
            <i class="pi pi-star dad-sidebar__tab-icon" aria-hidden="true"></i>
            <span>รายการโปรด</span>
          </button>
        </div>
      }

      <nav class="dad-sidebar__nav" aria-label="เมนูด้านข้าง">
        @if (activeTab() === 'fav' && !collapsed()) {
          @for (item of favoriteItems(); track item.menuCode) {
            <div class="dad-sidebar__group">
              <a
                [routerLink]="item.routePath || '/'"
                (click)="onNavClick()"
                [class.dad-sidebar__nav-item--active]="isActive(item.routePath)"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--child"
              >
                <span class="dad-sidebar__bullet-slot" aria-hidden="true">
                  <span class="dad-sidebar__bullet"></span>
                </span>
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

        @if (activeTab() === 'main' || collapsed()) {
        @for (node of menuTree; track node.menuCode) {
          @if (node.children.length) {
            <div class="dad-sidebar__group">
              <button
                type="button"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--parent"
                [attr.aria-expanded]="isExpanded(node.menuCode)"
                (click)="toggleParent(node.menuCode)"
                (mouseenter)="openRail(node, $event)"
                (mouseleave)="scheduleCloseRail()"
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
            </div>
          } @else {
            <div class="dad-sidebar__group">
              <a
                [routerLink]="node.routePath || '/'"
                (click)="onNavClick()"
                [class.dad-sidebar__nav-item--active]="isActive(node.routePath)"
                class="dad-sidebar__nav-item dad-sidebar__nav-item--link"
                [class.dad-sidebar__nav-item--pwd]="node.menuCode === 'EREMT07'"
                (mouseenter)="openRail(node, $event)"
                (mouseleave)="scheduleCloseRail()"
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
            </div>
          }
        }
        }
      </nav>
    </aside>

    <!-- Rail hover pop-up (collapsed only) — driven by JS, fixed-positioned -->
    @if (railPop(); as node) {
      <div
        class="dad-rail-pop"
        [style.top.px]="railTop()"
        [style.left.px]="railLeft()"
        role="menu"
        (mouseenter)="cancelCloseRail()"
        (mouseleave)="scheduleCloseRail()"
      >
        @if (node.children.length) {
          <span class="dad-rail-pop__title">{{ node.menuName }}</span>
          @for (child of node.children; track child.menuCode) {
            <a
              [routerLink]="child.routePath || '/'"
              (click)="onRailNav()"
              [class.dad-rail-pop__item--active]="isActive(child.routePath)"
              class="dad-rail-pop__item"
              role="menuitem"
            >{{ child.menuName }}</a>
          }
        } @else {
          <a
            [routerLink]="node.routePath || '/'"
            (click)="onRailNav()"
            [class.dad-rail-pop__item--active]="isActive(node.routePath)"
            class="dad-rail-pop__item"
            role="menuitem"
          >{{ node.menuName }}</a>
        }
      </div>
    }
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

  // Signals so OnPush re-renders correctly when router/clicks update them.
  readonly activeTab = signal<SidebarTab>('main');
  private readonly activeRoutePath = signal('');
  private readonly collapsedParents = signal<ReadonlySet<string>>(new Set<string>());

  // ── Rail hover pop-up state ──
  readonly railPop = signal<SidebarMenuNode | null>(null);
  readonly railTop = signal(0);
  readonly railLeft = signal(0);
  private railTimer: ReturnType<typeof setTimeout> | null = null;

  /** Recomputed only when the favorites signal changes (was rebuilt every CD before). */
  readonly favoriteItems = computed<SidebarMenuNode[]>(() => {
    this.favorites.favorites(); // register dependency
    const flat: SidebarMenuNode[] = [];
    const walk = (nodes: SidebarMenuNode[]): void => {
      for (const n of nodes) {
        if (n.routePath && this.favorites.isFavorite(n.routePath)) flat.push(n);
        if (n.children?.length) walk(n.children);
      }
    };
    walk(this.menuTree);
    return flat;
  });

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

  // ── Rail hover pop-up (only in collapsed/rail desktop mode) ──
  openRail(node: SidebarMenuNode, ev: Event): void {
    if (!this.collapsed() || this.isMobile()) return;
    this.cancelCloseRail();
    const el = ev.currentTarget as HTMLElement | null;
    if (!el) return;
    const r = el.getBoundingClientRect();
    this.railTop.set(Math.round(r.top));
    this.railLeft.set(Math.round(r.right + 24));
    this.railPop.set(node);
  }

  scheduleCloseRail(): void {
    this.cancelCloseRail();
    this.railTimer = setTimeout(() => this.railPop.set(null), 150);
  }

  cancelCloseRail(): void {
    if (this.railTimer) { clearTimeout(this.railTimer); this.railTimer = null; }
  }

  onRailNav(): void {
    this.cancelCloseRail();
    this.railPop.set(null);
    this.onNavClick();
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
    this.activeRoutePath.set(best);
  }

  isActive(routePath?: string): boolean {
    return !!routePath && routePath === this.activeRoutePath();
  }

  private initCollapsedState(): void {
    try {
      const currentUrl = this.router.url.split('?')[0];
      const collapsed = new Set<string>();

      for (const node of this.menuTree) {
        if (!node.children.length) {
          continue;
        }

        const hasActiveChild = node.children.some(
          child => child.routePath && currentUrl.startsWith(child.routePath)
        );

        if (!hasActiveChild) {
          collapsed.add(node.menuCode);
        }
      }

      this.collapsedParents.set(collapsed);
    } catch (error) {
      console.error('[SidebarComponent] initCollapsedState error:', error);
    }
  }

  toggleParent(menuCode: string): void {
    try {
      const next = new Set(this.collapsedParents());
      if (next.has(menuCode)) {
        next.delete(menuCode);
      } else {
        next.add(menuCode);
      }
      this.collapsedParents.set(next);
    } catch (error) {
      console.error('[SidebarComponent] toggleParent error:', error);
    }
  }

  isExpanded(menuCode: string): boolean {
    try {
      return !this.collapsedParents().has(menuCode);
    } catch (error) {
      console.error('[SidebarComponent] isExpanded error:', error);
      return false;
    }
  }
}
