import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly STORAGE_KEY = 'dad-rental-sidebar-collapsed';
  private static readonly MOBILE_QUERY = '(max-width: 767px)';

  /** true = sidebar collapsed to an icon rail (desktop/laptop), false = fully shown */
  readonly sidebarCollapsed = signal<boolean>(this.getSavedState());

  /** true = mobile-sized screen (< 768px) */
  readonly isMobile = signal<boolean>(false);

  /** true = drawer (overlay menu on mobile) is open */
  readonly drawerOpen = signal<boolean>(false);

  constructor() {
    try {
      if (typeof window !== 'undefined' && window.matchMedia) {
        const mq = window.matchMedia(LayoutService.MOBILE_QUERY);
        this.isMobile.set(mq.matches);
        mq.addEventListener('change', (e) => {
          this.isMobile.set(e.matches);
          if (!e.matches) this.drawerOpen.set(false); // left mobile view → close drawer
        });
      }
    } catch (error) {
      console.error('[LayoutService] media query init error:', error);
    }
  }

  /** hamburger button: mobile → toggle drawer, desktop → collapse/expand rail */
  toggleSidebar(): void {
    try {
      if (this.isMobile()) {
        this.drawerOpen.set(!this.drawerOpen());
      } else {
        this.setSidebarCollapsed(!this.sidebarCollapsed());
      }
    } catch (error) {
      console.error('[LayoutService] toggleSidebar error:', error);
    }
  }

  closeDrawer(): void {
    this.drawerOpen.set(false);
  }

  setSidebarCollapsed(collapsed: boolean): void {
    try {
      this.sidebarCollapsed.set(collapsed);
      localStorage.setItem(this.STORAGE_KEY, collapsed ? '1' : '0');
    } catch (error) {
      console.error('[LayoutService] setSidebarCollapsed error:', error);
    }
  }

  private getSavedState(): boolean {
    try {
      return localStorage.getItem(this.STORAGE_KEY) === '1';
    } catch (error) {
      console.error('[LayoutService] getSavedState error:', error);
      return false;
    }
  }
}
