import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TabsModule } from 'primeng/tabs';
import { MessageService, ConfirmationService } from 'primeng/api';
import { PageHeaderComponent } from '../../shared/components';

import {
  DemoFormTabComponent,
  DemoActionButtonsTabComponent,
  DemoComponentButtonTabComponent,
  DemoDataTabComponent,
  DemoOverlayTabComponent,
  DemoPanelTabComponent,
  DemoMiscTabComponent,
  DemoMediaTabComponent,
  DemoCardDesignTabComponent,
  DemoDashboardTabComponent,
  DemoOthersTabComponent,
} from './tabs';


@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [
    ToastModule, ConfirmDialogModule, TabsModule,
    PageHeaderComponent,
    DemoFormTabComponent, DemoActionButtonsTabComponent, DemoComponentButtonTabComponent,
    DemoDataTabComponent, DemoOverlayTabComponent,
    DemoPanelTabComponent, DemoMiscTabComponent, DemoMediaTabComponent,
    DemoCardDesignTabComponent, DemoDashboardTabComponent, DemoOthersTabComponent,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './demo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoComponent {
  /**
   * Currently open tab. Defaults to the Form tab (the first tab) so /demo opens
   * on it directly.
   */
  readonly activeTab = signal<string>('form');

  /**
   * Tabs opened so far. A tab is rendered the first time it becomes active and
   * then kept alive (the template guards on `isRendered`, not on `activeTab`):
   *  - initial load mounts only the Form tab → no ~2s long-task,
   *  - switching back to an already-seen tab is instant (no re-instantiation).
   */
  private readonly visited = new Set<string>([this.activeTab()]);

  setTab(value: string | number | undefined): void {
    if (value === undefined) return;
    const v = String(value);
    this.visited.add(v);
    this.activeTab.set(v);
  }

  /** True once a tab has been opened — keeps its component mounted thereafter. */
  isRendered(value: string): boolean {
    return this.visited.has(value);
  }
}
