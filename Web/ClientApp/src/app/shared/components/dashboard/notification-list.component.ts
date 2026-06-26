import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationItem } from './dashboard.models';

/** Notification list — icon chip + title + message + time. */
@Component({
  selector: 'app-notification-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <ul class="divide-y divide-outline-variant/30">
        @for (n of items; track $index) {
          <li class="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <span class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm" [class]="n.iconClass">
              <i [class]="n.icon"></i>
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-on-surface">{{ n.title }}</p>
              <p class="text-xs text-on-surface-variant">{{ n.message }}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] text-on-surface-variant whitespace-nowrap">{{ n.time }}</span>
          </li>
        }
      </ul>
    </div>
  `,
})
export class NotificationListComponent {
  @Input() title = '';
  @Input() items: NotificationItem[] = [];
}
