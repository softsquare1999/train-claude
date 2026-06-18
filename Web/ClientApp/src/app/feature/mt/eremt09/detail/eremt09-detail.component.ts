import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ToolbarComponent } from '../../../../shared/components/toolbar/toolbar.component';
import { ProgramTitleComponent } from '../../../../shared/components/program-title/program-title.component';

@Component({
  selector: 'app-eremt09-detail',
  standalone: true,
  imports: [TranslatePipe, ToolbarComponent, ProgramTitleComponent],
  templateUrl: './eremt09-detail.component.html',
})
export class Eremt09DetailComponent {}
