import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { MapDetailComponent, ContactItem } from '../../../../shared/components/map-detail/map-detail.component';

/**
 * Others tab — miscellaneous composite components (map + details, …).
 */
@Component({
  selector: 'app-demo-others-tab',
  standalone: true,
  imports: [CommonModule, CardComponent, MapDetailComponent],
  templateUrl: './others-tab.component.html',
})
export class DemoOthersTabComponent {
  mapQuery = 'หมู่บ้านเมืองเอก ตำบลหลักหก อำเภอเมืองปทุมธานี จังหวัดปทุมธานี';

  contactItems: ContactItem[] = [
    { icon: 'pi pi-building', text: 'บริษัท ธนารักษ์พัฒนาสินทรัพย์ จำกัด' },
    { icon: 'pi pi-phone', text: 'โทรศัพท์: 02-142-2233 , 02-142-2203' },
    {
      icon: 'pi pi-map-marker',
      text: '51/597 หมู่บ้านเมืองเอก หมู่ 7 ตำบลหลักหก อำเภอเมืองปทุมธานี จังหวัดปทุมธานี 12000 ประเทศไทย',
    },
    { icon: 'pi pi-print', text: 'โทรสาร: 02-143-8889' },
    { icon: 'pi pi-envelope', text: 'info@dad.co.th', href: 'mailto:info@dad.co.th' },
  ];
}
