import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageStatusTone } from '../image-status-card/image-status-card.component';

export interface SliderImage {
  src: string;
  alt?: string;
}

/**
 * Image slider — shows one image at a time with prev/next arrows and
 * clickable dash indicators at the bottom. Optional status badge overlay.
 */
@Component({
  selector: 'app-image-slider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  styles: [`
    :host { display: block; }

    .slider {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .slider__frame {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      border-radius: 10px;
      overflow: hidden;
      background: var(--dad-surface-container-low, #f3f3fa);
      border: 1px solid var(--dad-outline-variant, #dce4ea);
    }
    /* ── Track (slide effect) ── */
    .slider__track {
      display: flex;
      width: 100%;
      height: 100%;
      transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
      will-change: transform;
    }
    .slider__slide {
      flex: 0 0 100%;
      width: 100%;
      height: 100%;
    }
    .slider__img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* ── Fade effect — stack all slides, cross-fade the active one ── */
    .slider__track--fade {
      display: block;
      position: relative;
      transform: none !important;
    }
    .slider__track--fade .slider__slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 0.45s ease;
      pointer-events: none;
    }
    .slider__track--fade .slider__slide--active {
      opacity: 1;
      pointer-events: auto;
    }

    @media (prefers-reduced-motion: reduce) {
      .slider__track, .slider__track--fade .slider__slide { transition: none; }
    }

    /* ── Status badge ── */
    .slider__badge {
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
    .slider__badge[data-tone="available"] { --tone: var(--dad-success, #2e7d32); }
    .slider__badge[data-tone="occupied"]  { --tone: var(--dad-error, #ba1a1a); }
    .slider__badge[data-tone="reserved"]  { --tone: #b7791f; }
    .slider__badge[data-tone="inactive"]  { --tone: #6b7280; }
    .slider__badge .dot {
      width: 8px; height: 8px; border-radius: 9999px; background: #fff;
      box-shadow: 0 0 0 2px rgba(255,255,255,.35); flex-shrink: 0;
    }

    /* ── Counter ── */
    .slider__counter {
      position: absolute;
      right: 10px;
      bottom: 10px;
      padding: 2px 10px;
      border-radius: 9999px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-family: var(--dad-font-family);
      font-size: 12px;
      font-weight: 600;
      line-height: 18px;
    }

    /* ── Arrows ── */
    .slider__arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.9);
      color: var(--dad-primary, #003878);
      cursor: pointer;
      font-size: 15px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      transition: background 0.15s, opacity 0.15s;
    }
    .slider__arrow:hover { background: #ffffff; }
    .slider__arrow--prev { left: 10px; }
    .slider__arrow--next { right: 10px; }
    .slider__arrow:disabled { opacity: 0.4; cursor: default; }

    /* ── Dash indicators ── */
    .slider__dashes {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 2px 0;
    }
    .slider__dash {
      flex: 0 1 36px;
      height: 5px;
      min-width: 16px;
      max-width: 44px;
      padding: 0;
      border: none;
      border-radius: 9999px;
      background: var(--dad-outline-variant, #c2c6d3);
      cursor: pointer;
      transition: background 0.18s, transform 0.18s;
    }
    .slider__dash:hover { background: #9aa3af; }
    .slider__dash--active {
      background: var(--dad-primary, #003878);
      transform: scaleY(1.15);
    }
  `],
  template: `
    @if (images.length) {
      <div class="slider">
        <div class="slider__frame">
          <div
            class="slider__track"
            [class.slider__track--fade]="effect === 'fade'"
            [style.transform]="trackTransform"
          >
            @for (img of images; track $index) {
              <div class="slider__slide" [class.slider__slide--active]="$index === current">
                <img class="slider__img" [src]="img.src" [alt]="img.alt || ''" />
              </div>
            }
          </div>

          @if (statusLabel) {
            <span class="slider__badge" [attr.data-tone]="status">
              <span class="dot"></span>{{ statusLabel }}
            </span>
          }

          @if (images.length > 1 && showArrows) {
            <button
              type="button"
              class="slider__arrow slider__arrow--prev"
              aria-label="รูปก่อนหน้า"
              [disabled]="!circular && current === 0"
              (click)="prev()"
            ><i class="pi pi-chevron-left"></i></button>

            <button
              type="button"
              class="slider__arrow slider__arrow--next"
              aria-label="รูปถัดไป"
              [disabled]="!circular && current === images.length - 1"
              (click)="next()"
            ><i class="pi pi-chevron-right"></i></button>
          }

          @if (images.length > 1 && showCounter) {
            <span class="slider__counter">{{ current + 1 }} / {{ images.length }}</span>
          }
        </div>

        @if (images.length > 1) {
          <div class="slider__dashes" role="tablist" aria-label="เลือกรูป">
            @for (img of images; track $index) {
              <button
                type="button"
                role="tab"
                class="slider__dash"
                [class.slider__dash--active]="$index === current"
                [attr.aria-selected]="$index === current"
                [attr.aria-label]="'ไปที่รูปที่ ' + ($index + 1)"
                (click)="goTo($index)"
              ></button>
            }
          </div>
        }
      </div>
    }
  `,
})
export class ImageSliderComponent {
  @Input() images: SliderImage[] = [];
  @Input() statusLabel = '';
  @Input() status: ImageStatusTone = 'available';
  /** Wrap around at the ends */
  @Input() circular = true;
  /** Show the prev/next arrow buttons (navigate via the bottom dashes when false) */
  @Input() showArrows = true;
  /** Show the "current / total" counter badge */
  @Input() showCounter = true;
  /** Transition effect between images */
  @Input() effect: 'slide' | 'fade' = 'slide';

  current = 0;

  /** Translate the track for the slide effect (null lets the fade CSS take over) */
  get trackTransform(): string | null {
    return this.effect === 'slide' ? `translateX(${-this.current * 100}%)` : null;
  }

  prev(): void {
    if (!this.images.length) return;
    if (this.current === 0) {
      if (this.circular) this.current = this.images.length - 1;
    } else {
      this.current--;
    }
  }

  next(): void {
    if (!this.images.length) return;
    if (this.current === this.images.length - 1) {
      if (this.circular) this.current = 0;
    } else {
      this.current++;
    }
  }

  goTo(i: number): void {
    if (i >= 0 && i < this.images.length) this.current = i;
  }
}
