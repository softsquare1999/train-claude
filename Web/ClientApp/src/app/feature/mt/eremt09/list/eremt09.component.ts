import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProgramTitleComponent } from '../../../../shared/components/program-title/program-title.component';

@Component({
  selector: 'app-eremt09',
  standalone: true,
  imports: [TranslatePipe, ProgramTitleComponent],
  templateUrl: './eremt09.component.html',
})
export class Eremt09Component {}
