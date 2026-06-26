import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityItem } from './dashboard.models';

/** Activity feed — vertical timeline of recent actions. */
@Component({
  selector: 'app-activity-feed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-4 text-base font-bold text-on-surface">{{ title }}</h3> }
      <ol class="relative">
        <span class="absolute left-[9px] top-2 bottom-2 w-0.5 bg-outline-variant/60"></span>
        @for (a of items; track $index) {
          <li class="relative flex gap-4 pb-5 last:pb-0">
            <span class="relative z-10 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] text-white ring-4 ring-white" [class]="a.dotClass">
              <i [class]="a.icon"></i>
            </span>
            <div class="-mt-0.5">
              <p class="text-sm font-semibold text-on-surface">{{ a.title }}</p>
              <p class="text-xs text-on-surface-variant">{{ a.time }}</p>
            </div>
          </li>
        }
      </ol>
    </div>
  `,
})
export class ActivityFeedComponent {
  @Input() title = '';
  @Input() items: ActivityItem[] = [];
}
