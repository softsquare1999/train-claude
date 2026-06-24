import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  /** Show the full-page loading overlay */
  readonly visible = signal(true);

  show(): void {
    try {
      this.visible.set(true);
    } catch (error) {
      console.error('LoadingService.show failed', error);
    }
  }

  hide(): void {
    try {
      this.visible.set(false);
    } catch (error) {
      console.error('LoadingService.hide failed', error);
    }
  }
}
