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
  mapQuery = 'ศูนย์ราชการเฉลิมพระเกียรติ 80 พรรษา แจ้งวัฒนะ กรุงเทพมหานคร';

  contactItems: ContactItem[] = [
    { icon: 'pi pi-building', text: 'บริษัท ธนารักษ์พัฒนาสินทรัพย์ จำกัด' },
    { icon: 'pi pi-phone', text: 'โทรศัพท์: 02-142-2233 , 02-142-2203' },
    {
      icon: 'pi pi-map-marker',
      text: 'เลขที่ 120 อาคารธนพิพัฒน์ ศูนย์ราชการเฉลิมพระเกียรติ ๘๐ พรรษา ๕ ธันวาคม ๒๕๕๐ ถนนแจ้งวัฒนะ แขวงทุ่งสองห้อง เขตหลักสี่ กรุงเทพมหานคร 10210',
    },
    { icon: 'pi pi-print', text: 'โทรสาร: 02-143-8889' },
    { icon: 'pi pi-envelope', text: 'info@dad.co.th', href: 'mailto:info@dad.co.th' },
  ];
}
