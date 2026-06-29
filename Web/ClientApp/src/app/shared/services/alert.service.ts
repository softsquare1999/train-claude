import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

/**
 * Standard Alert Message (toast) service.
 *
 * Single API for all four alert types — only the color, icon and text change per
 * type (the look is defined once by the global `.p-toast` styling in styles.scss).
 * Alerts are shown top-right and stacked by the global `<p-toast>` outlet in
 * AppComponent.
 *
 * Auto-close policy (per design spec): success / warning / information close
 * automatically after ~4s; errors stay open until the user closes them with the
 * X button, so a failure is never missed.
 */

/** Auto-close duration for non-error alerts (ms) — spec allows 3–5s. */
const AUTO_CLOSE_MS = 4000;

type AlertSeverity = 'success' | 'warn' | 'error' | 'info';

@Injectable({ providedIn: 'root' })
export class AlertService {
  private readonly message = inject(MessageService);

  /** สำเร็จ (Success) */
  success(summary: string, detail?: string): void {
    this.show('success', 'pi pi-check-circle', summary, detail);
  }

  /** ข้อมูลไม่ครบถ้วน (Warning) */
  warning(summary: string, detail?: string): void {
    this.show('warn', 'pi pi-exclamation-triangle', summary, detail);
  }

  /** ข้อผิดพลาด (Error) — sticky: the user must close it. */
  error(summary: string, detail?: string): void {
    this.show('error', 'pi pi-times-circle', summary, detail, true);
  }

  /** ข้อมูลเพิ่มเติม (Information) */
  info(summary: string, detail?: string): void {
    this.show('info', 'pi pi-info-circle', summary, detail);
  }

  /** Remove all currently visible alerts. */
  clear(): void {
    this.message.clear();
  }

  private show(
    severity: AlertSeverity,
    icon: string,
    summary: string,
    detail: string | undefined,
    sticky = false,
  ): void {
    this.message.add({
      severity,
      icon,
      summary,
      detail,
      closable: true,
      sticky,
      life: sticky ? undefined : AUTO_CLOSE_MS,
    });
  }
}
