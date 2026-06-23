import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly STORAGE_KEY = 'dad-rental-sidebar-collapsed';

  /** true = sidebar ย่อเหลือแถบไอคอน (rail), false = แสดงเต็ม */
  readonly sidebarCollapsed = signal<boolean>(this.getSavedState());

  toggleSidebar(): void {
    try {
      this.setSidebarCollapsed(!this.sidebarCollapsed());
    } catch (error) {
      console.error('[LayoutService] toggleSidebar error:', error);
    }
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
