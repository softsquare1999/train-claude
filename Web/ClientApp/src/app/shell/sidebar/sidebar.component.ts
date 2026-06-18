import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationMenuService } from '../../core/navigation/navigation-menu.service';
import { SidebarMenuNode } from '../../core/navigation/navigation-menu.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  styles: [':host { display: flex; flex-direction: column; flex-shrink: 0; align-self: stretch; width: 280px; min-height: 100%; }'],
  template: `
    <aside class="dad-sidebar">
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

      <nav class="dad-sidebar__nav" aria-label="เมนูด้านข้าง">
        @for (node of menuTree; track node.menuCode) {
          @if (node.children.length) {
            <button
              type="button"
              class="dad-sidebar__nav-item dad-sidebar__nav-item--parent"
              [attr.aria-expanded]="isExpanded(node.menuCode)"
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
                  routerLinkActive="dad-sidebar__nav-item--active"
                  class="dad-sidebar__nav-item dad-sidebar__nav-item--child"
                >
                  <span class="dad-sidebar__bullet-slot" aria-hidden="true">
                    <span class="dad-sidebar__bullet"></span>
                  </span>
                  <span class="dad-sidebar__nav-label dad-sidebar__nav-label--child">{{ child.menuName }}</span>
                </a>
              }
            }
          } @else {
            <a
              [routerLink]="node.routePath || '/'"
              routerLinkActive="dad-sidebar__nav-item--active"
              class="dad-sidebar__nav-item dad-sidebar__nav-item--link"
              [class.dad-sidebar__nav-item--pwd]="node.menuCode === 'SIDE_PWD'"
            >
              @if (node.menuIcon) {
                <span class="dad-sidebar__icon-slot" aria-hidden="true">
                  <i [class]="node.menuIcon + ' dad-sidebar__nav-icon'"></i>
                </span>
              }
              <span class="dad-sidebar__nav-label">{{ node.menuName }}</span>
            </a>
          }
        }
      </nav>
    </aside>
  `,
})
export class SidebarComponent implements OnInit {
  private readonly navMenu = inject(NavigationMenuService);
  private readonly router = inject(Router);

  menuTree: SidebarMenuNode[] = this.navMenu.getSidebarTree();
  private readonly collapsedParents = new Set<string>();

  ngOnInit(): void {
    try {
      this.initCollapsedState();
    } catch (error) {
      console.error('[SidebarComponent] ngOnInit error:', error);
    }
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
