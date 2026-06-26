import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaderItem } from './dashboard.models';

/** Leaderboard — ranked list with medal colors for the top three. */
@Component({
  selector: 'app-leaderboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1 h-full">
      @if (title) { <h3 class="mb-3 text-base font-bold text-on-surface">{{ title }}</h3> }
      <ul class="divide-y divide-outline-variant/30">
        @for (it of items; track it.name; let i = $index) {
          <li class="flex items-center gap-3 py-2.5">
            <span class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-extrabold" [class]="rankClass(i)">{{ i + 1 }}</span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-on-surface">{{ it.name }}</p>
              @if (it.sub) { <p class="truncate text-xs text-on-surface-variant">{{ it.sub }}</p> }
            </div>
            <span class="flex-shrink-0 text-sm font-bold text-on-surface">{{ it.value }}</span>
          </li>
        }
      </ul>
    </div>
  `,
})
export class LeaderboardComponent {
  @Input() title = '';
  @Input() items: LeaderItem[] = [];

  rankClass(i: number): string {
    switch (i) {
      case 0: return 'bg-[#f5c518] text-white';   // gold
      case 1: return 'bg-[#b8bcc4] text-white';   // silver
      case 2: return 'bg-[#cd7f32] text-white';   // bronze
      default: return 'bg-primary/10 text-primary';
    }
  }
}
