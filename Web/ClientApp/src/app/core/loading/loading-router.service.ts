import { Injectable, inject } from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { LoadingService } from './loading.service';

const MIN_NAV_LOADING_MS = 350;

@Injectable({ providedIn: 'root' })
export class LoadingRouterService {
  private readonly router = inject(Router);
  private readonly loading = inject(LoadingService);

  private appReady = false;
  private navActive = false;
  private shownAt = 0;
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
      this.shownAt = Date.now();
      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
      }
      this.loading.show();
    } catch (error) {
      console.error('LoadingRouterService.onNavigationStart failed', error);
    }
  }

  private onNavigationEnd(): void {
    try {
      if (!this.navActive) return;
      this.navActive = false;

      const remain = Math.max(0, MIN_NAV_LOADING_MS - (Date.now() - this.shownAt));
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
