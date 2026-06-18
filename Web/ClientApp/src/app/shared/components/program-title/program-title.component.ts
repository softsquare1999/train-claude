import { Component } from '@angular/core';

@Component({
  selector: 'app-program-title',
  standalone: true,
  template: `
    <h1 class="text-xl font-semibold text-primary mb-md">
      <ng-content />
    </h1>
  `
})
export class ProgramTitleComponent {}
