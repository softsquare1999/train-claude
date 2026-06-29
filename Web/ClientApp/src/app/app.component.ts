import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { I18nService } from './core/i18n/i18n.service';
import { LoadingService } from './core/loading/loading.service';
import { LoadingRouterService } from './core/loading/loading-router.service';
import { DadLoadingOverlayComponent } from './shared/components/loading/dad-loading-overlay.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ToastModule, ConfirmDialogModule, DadLoadingOverlayComponent],
  template: `
    <app-dad-loading-overlay />
    <p-toast position="top-right" />
    <p-confirmDialog [draggable]="false" />
    <router-outlet />
  `
})
export class AppComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  private readonly loading = inject(LoadingService);
  private readonly loadingRouter = inject(LoadingRouterService);
  private readonly bootedAt = Date.now();

  ngOnInit(): void {
    try {
      this.i18n.init();
      this.hideLoadingWhenReady();
    } catch (error) {
      console.error('AppComponent.ngOnInit failed', error);
      this.loading.hide();
    }
  }

  private hideLoadingWhenReady(): void {
    try {
      const minMs = 150;
      const remain = Math.max(0, minMs - (Date.now() - this.bootedAt));
      setTimeout(() => {
        try {
          this.loading.hide();
          this.loadingRouter.markAppReady();
        } catch (error) {
          console.error('AppComponent.hideLoadingWhenReady callback failed', error);
        }
      }, remain);
    } catch (error) {
      console.error('AppComponent.hideLoadingWhenReady failed', error);
      this.loading.hide();
      this.loadingRouter.markAppReady();
    }
  }
}
