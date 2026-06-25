import { Component } from '@angular/core';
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
})
export class DemoComponent { }
