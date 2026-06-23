import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'app-demo-component-button-tab',
  standalone: true,
  imports: [FormsModule, ButtonModule, ToggleSwitchModule],
  templateUrl: './component-button-tab.component.html',
})
export class DemoComponentButtonTabComponent {
  componentButtonValue = true;
}
