import { Injectable, signal } from '@angular/core';
import { TemplatePortal } from '@angular/cdk/portal';

@Injectable({ providedIn: 'root' })
export class ToolbarService {
  readonly portal = signal<TemplatePortal | null>(null);

  set(p: TemplatePortal): void {
    this.portal.set(p);
  }

  clear(p: TemplatePortal): void {
    if (this.portal() === p) this.portal.set(null);
  }
}
