import { Component } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TabsModule } from 'primeng/tabs';
import { MessageService, ConfirmationService } from 'primeng/api';

import {
  DemoFormTabComponent,
  DemoActionButtonsTabComponent,
  DemoComponentButtonTabComponent,
  DemoDataTabComponent,
  DemoOverlayTabComponent,
  DemoNavTabComponent,
  DemoPanelTabComponent,
  DemoMiscTabComponent,
  DemoMediaTabComponent,
} from './tabs';


@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [
    ToastModule, ConfirmDialogModule, TabsModule,
    DemoFormTabComponent, DemoActionButtonsTabComponent, DemoComponentButtonTabComponent,
    DemoDataTabComponent, DemoOverlayTabComponent, DemoNavTabComponent,
    DemoPanelTabComponent, DemoMiscTabComponent, DemoMediaTabComponent,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './demo.component.html',
})
export class DemoComponent {}
