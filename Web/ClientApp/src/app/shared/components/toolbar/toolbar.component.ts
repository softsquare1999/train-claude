import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }
    .toolbar {
      background: rgba(255,255,255,0.96);
      border-bottom: 1px solid #dce4ea;
      padding: 10px 0;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
      position: sticky;
      top: 0;
      z-index: 10;
    }
    .btn-back {
      height: 38px;
      min-width: 38px;
      padding: 0 10px;
      border-radius: 5px;
      border: 1px solid #ced9e0;
      background: #fff;
      color: #39454f;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
    .btn-back:hover { background: #f3f7f6; }
    .spacer { flex: 1; }
  `],
  template: `
    <div class="toolbar">
      @if (backPath) {
        <button class="btn-back" type="button" (click)="goBack()" title="ย้อนกลับ">
          <i class="pi pi-arrow-left"></i>
        </button>
      }
      <div class="spacer"></div>
      <ng-content />
    </div>
  `
})
export class ToolbarComponent {
  @Input() backPath = '';
  private readonly router = inject(Router);

  goBack(): void {
    if (this.backPath) this.router.navigate([this.backPath]);
    else window.history.back();
  }
}
