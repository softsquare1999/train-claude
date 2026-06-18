import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }
    .card {
      background: #fff;
      border: 1px solid #dce4ea;
      border-radius: 5px;
      box-shadow: 0 2px 7px rgba(0,0,0,.05);
      padding: 18px 20px;
    }
    .section-title {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 16px;
      font-weight: 800;
      margin-bottom: 18px;
      color: #111827;
    }
    .section-title i { color: #263442; font-size: 17px; }
  `],
  template: `
    <div class="card">
      @if (header) {
        <div class="section-title">
          @if (icon) { <i [class]="icon"></i> }
          {{ header }}
        </div>
      }
      <ng-content />
    </div>
  `
})
export class CardComponent {
  @Input() header = '';
  @Input() icon   = '';
}
