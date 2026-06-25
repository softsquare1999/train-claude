import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { BadgeModule } from 'primeng/badge';
import { ChipModule } from 'primeng/chip';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MeterGroupModule } from 'primeng/metergroup';
import { SkeletonModule } from 'primeng/skeleton';
import { InplaceModule } from 'primeng/inplace';
import { BlockUIModule } from 'primeng/blockui';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-demo-misc-tab',
  standalone: true,
  imports: [
    FormsModule, TagModule, BadgeModule, ChipModule, AvatarModule, AvatarGroupModule,
    ProgressBarModule, ProgressSpinnerModule, MeterGroupModule, SkeletonModule,
    InplaceModule, BlockUIModule, DividerModule, ButtonModule, InputTextModule, CardComponent,
  ],
  templateUrl: './misc-tab.component.html',
})
export class DemoMiscTabComponent {
  textValue = '';
  panelBlocked = false;

  meterItems = [
    { label: 'ที่ว่าง',  value: 30, color: '#4ea853' },
    { label: 'กำลังใช้', value: 50, color: '#fb9200' },
    { label: 'จองแล้ว', value: 20, color: '#003878' },
  ];

  // PrimeIcons icons for the reference grid
  readonly icons = [
    'pi-home','pi-user','pi-cog','pi-search','pi-plus','pi-minus','pi-check',
    'pi-times','pi-pencil','pi-trash','pi-save','pi-download','pi-upload','pi-refresh',
    'pi-arrow-left','pi-arrow-right','pi-chevron-down','pi-chevron-up','pi-calendar',
    'pi-clock','pi-bell','pi-envelope','pi-file','pi-folder','pi-image','pi-lock',
    'pi-unlock','pi-eye','pi-eye-slash','pi-star','pi-heart','pi-flag','pi-building',
    'pi-sitemap','pi-table','pi-print','pi-send','pi-ban','pi-history','pi-id-card',
    'pi-dollar','pi-credit-card','pi-tags','pi-tag','pi-bookmark','pi-share-alt',
    'pi-filter','pi-sort','pi-bars','pi-th-large','pi-list','pi-database','pi-server',
  ];

  toggleBlock(): void {
    this.panelBlocked = !this.panelBlocked;
    if (this.panelBlocked) setTimeout(() => { this.panelBlocked = false; }, 3000);
  }
}
