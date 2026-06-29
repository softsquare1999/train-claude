import { Injectable, inject } from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
  GuardsCheckStart,
  GuardsCheckEnd,
} from '@angular/router';
import { LoadingService } from './loading.service';

const NAV_SHOW_DELAY_MS = 200;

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
          this.onNavigationStart();
        } else if (event instanceof GuardsCheckStart) {
          this.onGuardsCheckStart();
        } else if (event instanceof GuardsCheckEnd) {
          this.onGuardsCheckEnd(event);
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

  private onNavigationStart(): void {
    try {
      if (!this.appReady) return;

      this.navActive = true;
      this.shownAt = 0;

      if (this.hideTimer) {
        clearTimeout(this.hideTimer);
        this.hideTimer = null;
      }

      this.scheduleShow();
    } catch (error) {
      console.error('LoadingRouterService.onNavigationStart failed', error);
    }
  }

  /** (Re)arm the delayed show. Cancels any pending timer first. */
  private scheduleShow(): void {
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
  }

  private onGuardsCheckStart(): void {
    try {
      if (!this.navActive) return;
      if (this.showTimer) {
        clearTimeout(this.showTimer);
        this.showTimer = null;
      }
      if (this.shownAt) {
        this.loading.hide();
        this.shownAt = 0;
      }
    } catch (error) {
      console.error('LoadingRouterService.onGuardsCheckStart failed', error);
    }
  }

  private onGuardsCheckEnd(event: GuardsCheckEnd): void {
    try {
      if (!this.navActive) return;
      if (event.shouldActivate) this.scheduleShow();
    } catch (error) {
      console.error('LoadingRouterService.onGuardsCheckEnd failed', error);
    }
  }

  private onNavigationEnd(): void {
    try {
      if (!this.navActive) return;
      this.navActive = false;

      if (this.showTimer) {
        clearTimeout(this.showTimer);
        this.showTimer = null;
        return;
      }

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
