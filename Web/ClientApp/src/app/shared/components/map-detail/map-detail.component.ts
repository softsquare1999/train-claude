import { Component, ChangeDetectionStrategy, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface ContactItem {
  icon: string;
  text: string;
  /** Optional link (e.g. mailto:, tel:, https://) — rendered as an anchor */
  href?: string;
}

/**
 * Map + details panel — an embedded map on the left and a labeled contact/detail
 * list on the right (e.g. a place / office location detail page).
 */
@Component({
  selector: 'app-map-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-md">

      <!-- Map -->
      <div class="lg:col-span-2 rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1">
        <h3 class="mb-3 text-base font-bold text-on-surface">{{ mapTitle }}</h3>
        <div class="overflow-hidden rounded-md border border-outline-variant/50">
          <iframe
            [src]="safeMapSrc"
            title="แผนที่"
            class="block w-full h-[300px] sm:h-[420px]"
            style="border: 0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </div>

      <!-- Details -->
      <div class="rounded-lg border border-outline-variant/40 bg-white p-5 shadow-level-1">
        <h3 class="mb-4 text-base font-bold text-on-surface">{{ detailTitle }}</h3>
        <ul class="space-y-5">
          @for (it of items; track it.text) {
            <li class="flex items-start gap-3">
              <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-outline-variant/60 bg-surface-container-low text-primary">
                <i [class]="it.icon"></i>
              </span>
              <div class="flex-1 pt-1.5 text-sm leading-relaxed text-on-surface">
                @if (it.href) {
                  <a [href]="it.href" class="text-primary hover:underline">{{ it.text }}</a>
                } @else {
                  {{ it.text }}
                }
              </div>
            </li>
          }
        </ul>
      </div>

    </div>
  `,
})
export class MapDetailComponent {
  private readonly sanitizer = inject(DomSanitizer);

  @Input() mapTitle = 'แผนที่';
  @Input() detailTitle = 'รายละเอียด';
  @Input() items: ContactItem[] = [];

  safeMapSrc: SafeResourceUrl;
  private query = 'หมู่บ้านเมืองเอก ตำบลหลักหก อำเภอเมืองปทุมธานี จังหวัดปทุมธานี';

  constructor() {
    this.safeMapSrc = this.buildSrc(this.query);
  }

  /** Address / place query — builds a key-less Google Maps embed */
  @Input() set mapQuery(v: string) {
    if (v) {
      this.query = v;
      this.safeMapSrc = this.buildSrc(v);
    }
  }

  /** Full embed URL override (takes precedence over mapQuery) */
  @Input() set mapSrc(v: string) {
    if (v) this.safeMapSrc = this.sanitizer.bypassSecurityTrustResourceUrl(v);
  }

  private buildSrc(query: string): SafeResourceUrl {
    const url = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
