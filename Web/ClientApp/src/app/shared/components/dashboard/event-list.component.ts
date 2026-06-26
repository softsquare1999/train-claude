import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventItem } from './dashboard.models';

/** Upcoming events — date block + title + time/location. */
@Component({
  selector: 'app-event-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <ul class="space-y-3">
        @for (e of items; track e.title) {
          <li class="flex items-center gap-3">
            <div class="flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-lg text-white" [class]="e.accent || 'bg-primary'">
              <span class="text-base font-extrabold leading-none">{{ e.day }}</span>
              <span class="text-[10px] uppercase">{{ e.month }}</span>
            </div>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-on-surface">{{ e.title }}</p>
              <div class="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-on-surface-variant">
                @if (e.time) { <span class="inline-flex items-center gap-1"><i class="pi pi-clock text-[10px]"></i>{{ e.time }}</span> }
                @if (e.location) { <span class="inline-flex items-center gap-1"><i class="pi pi-map-marker text-[10px]"></i>{{ e.location }}</span> }
              </div>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
})
export class EventListComponent {
  @Input() title = '';
  @Input() items: EventItem[] = [];
}
