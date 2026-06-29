import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ImageStatusTone = 'available' | 'occupied' | 'reserved' | 'inactive';

/**
 * Image card with a status badge overlay + optional caption.
 * e.g. a rental space thumbnail showing "available" / "occupied".
 */
@Component({
  selector: 'app-image-status-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }

    .isc {
      margin: 0;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      border: 1px solid var(--dad-outline-variant, #dce4ea);
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 2px 7px rgba(0, 0, 0, 0.05);
      transition: box-shadow 0.18s, transform 0.18s;
    }
    .isc--clickable { cursor: pointer; }
    .isc--clickable:hover {
      box-shadow: 0 8px 20px -6px rgba(0, 56, 120, 0.22);
      transform: translateY(-2px);
    }

    .isc__media {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      background: var(--dad-surface-container-low, #f3f3fa);
      overflow: hidden;
    }
    .isc__img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* ── Status badge ── */
    .isc__badge {
      position: absolute;
      top: 10px;
      left: 10px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 9999px;
      font-family: var(--dad-font-family);
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #ffffff;
      background: var(--tone, #6b7280);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
      --tone: #6b7280;
    }
    .isc__badge[data-tone="available"] { --tone: var(--dad-success, #2e7d32); }
    .isc__badge[data-tone="occupied"]  { --tone: var(--dad-error, #ba1a1a); }
    .isc__badge[data-tone="reserved"]  { --tone: #b7791f; }
    .isc__badge[data-tone="inactive"]  { --tone: #6b7280; }

    .isc__dot {
      width: 8px;
      height: 8px;
      border-radius: 9999px;
      background: #ffffff;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.35);
      flex-shrink: 0;
    }

    /* ── Caption ── */
    .isc__caption {
      padding: 10px 14px;
      font-family: var(--dad-font-family);
      font-size: 14px;
      font-weight: 700;
      line-height: 1.4;
      color: var(--dad-primary, #003878);
    }
    .isc__caption-sub {
      display: block;
      margin-top: 2px;
      font-size: 12px;
      font-weight: 500;
      color: var(--dad-on-surface-variant, #64727c);
    }
  `],
  template: `
    <figure class="isc" [class.isc--clickable]="clickable">
      <div class="isc__media">
        <img class="isc__img" [src]="image" [alt]="title || ''" />
        @if (statusLabel) {
          <span class="isc__badge" [attr.data-tone]="status">
            <span class="isc__dot"></span>{{ statusLabel }}
          </span>
        }
      </div>
      @if (title || subtitle) {
        <figcaption class="isc__caption">
          {{ title }}
          @if (subtitle) { <span class="isc__caption-sub">{{ subtitle }}</span> }
        </figcaption>
      }
    </figure>
  `,
})
export class ImageStatusCardComponent {
  @Input() image = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() statusLabel = '';
  @Input() status: ImageStatusTone = 'available';
  @Input() clickable = false;
}
