import { Injectable, inject } from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { LoadingService } from './loading.service';

/**
 * Wait this long before showing the overlay. Navigations that finish faster
 * than this (the common case — lazy chunk already cached) never show it, so
 * switching menus feels instant instead of flashing a blur every time.
 */
const NAV_SHOW_DELAY_MS = 200;

/**
 * Once the overlay IS shown (slow navigation), keep it up at least this long
 * to avoid a jarring flash. Only applies to navigations slower than the delay.
 */
const MIN_NAV_VISIBLE_MS = 300;

@Injectable({ providedIn: 'root' })
export class LoadingRouterService {
  private readonly router = inject(Router);
  private readonly loading = inject(LoadingService);

  private appReady = false;
  private navActive = false;
  private shownAt = 0;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    try {
      this.bindRouterEvents();
    } catch (error) {
      console.error('LoadingRouterService constructor failed', error);
    }
  }

  markAppReady(): void {
    try {
      this.appReady = true;
    } catch (error) {
      console.error('LoadingRouterService.markAppReady failed', error);
    }
  }

  private bindRouterEvents(): void {
    try {
      this.router.events.subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.onNavigationStart(event);
        } else if (
          event instanceof NavigationEnd ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError
        ) {
          this.onNavigationEnd();
        }
      });
    } catch (error) {
      console.error('LoadingRouterService.bindRouterEvents failed', error);
    }
  }

  private onNavigationStart(_event: NavigationStart): void {
    try {
      if (!this.appReady) return;

      this.navActive = true;
      this.shownAt = 0;

      // Cancel any pending hide from a previous navigation.
      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
      }

      // Don't show immediately — only if the navigation is still running after
      // the delay. Fast (cached) navigations clear this timer in onNavigationEnd
      // before it ever fires, so no overlay flashes.
      if (this.showTimer) clearTimeout(this.showTimer);
      this.showTimer = setTimeout(() => {
        try {
          this.showTimer = null;
          this.shownAt = Date.now();
          this.loading.show();
        } catch (error) {
          console.error('LoadingRouterService show timer failed', error);
        }
      }, NAV_SHOW_DELAY_MS);
    } catch (error) {
      console.error('LoadingRouterService.onNavigationStart failed', error);
    }
  }

  private onNavigationEnd(): void {
    try {
      if (!this.navActive) return;
      this.navActive = false;

      // Navigation finished before the overlay was due — never show it.
      if (this.showTimer) {
        clearTimeout(this.showTimer);
        this.showTimer = null;
        return;
      }

      // Overlay is already visible (slow navigation) — keep it up just long
      // enough to avoid a flash, then hide.
      const remain = Math.max(0, MIN_NAV_VISIBLE_MS - (Date.now() - this.shownAt));
      this.hideTimer = setTimeout(() => {
        try {
          this.loading.hide();
          this.hideTimer = null;
        } catch (error) {
          console.error('LoadingRouterService.onNavigationEnd hide failed', error);
        }
      }, remain);
    } catch (error) {
      console.error('LoadingRouterService.onNavigationEnd failed', error);
      this.loading.hide();
    }
  }
}
