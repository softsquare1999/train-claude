import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { ImageModule } from 'primeng/image';
import { GalleriaModule } from 'primeng/galleria';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ImageStatusCardComponent } from '../../../../shared/components/image-status-card/image-status-card.component';
import { ImageSliderComponent, SliderImage } from '../../../../shared/components/image-slider/image-slider.component';

@Component({
  selector: 'app-demo-media-tab',
  standalone: true,
  imports: [
    CarouselModule, ImageModule, GalleriaModule, CardComponent,
    ImageStatusCardComponent, ImageSliderComponent,
  ],
  templateUrl: './media-tab.component.html',
})
export class DemoMediaTabComponent {
  carouselItems = [
    { name: 'อาคาร A', image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature1.jpg' },
    { name: 'อาคาร B', image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature2.jpg' },
    { name: 'อาคาร C', image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature3.jpg' },
  ];

  galleriaImages = [
    { src: 'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria1.jpg', alt: 'ภาพ 1' },
    { src: 'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria2.jpg', alt: 'ภาพ 2' },
    { src: 'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria3.jpg', alt: 'ภาพ 3' },
  ];

  // ── Image slider demo (multiple images of one space) ──
  spaceImages: SliderImage[] = [
    { src: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature1.jpg', alt: 'พื้นที่ร้านค้า มุมที่ 1' },
    { src: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature2.jpg', alt: 'พื้นที่ร้านค้า มุมที่ 2' },
    { src: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature3.jpg', alt: 'พื้นที่ร้านค้า มุมที่ 3' },
  ];
}
