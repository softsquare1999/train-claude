import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="dad-footer">
      <div class="dad-footer__inner">
        <div class="dad-footer__brand-row">
          <span class="dad-footer__brand-name">THAI STATE RENTAL</span>
          <span class="dad-footer__divider" aria-hidden="true"></span>
          <span class="dad-footer__brand-sub">พอร์ทัลอย่างเป็นทางการ</span>
        </div>

        <nav class="dad-footer__nav" aria-label="ลิงก์ท้ายหน้า">
          <a href="javascript:void(0)">เงื่อนไขการให้บริการ</a>
          <a href="javascript:void(0)">นโยบายความเป็นส่วนตัว</a>
          <a href="javascript:void(0)">ราชกิจจานุเบกษา</a>
          <a href="javascript:void(0)">ติดต่อเรา</a>
        </nav>

        <p class="dad-footer__copy">
          © 2024 ระบบเช่าพื้นที่รัฐวิสาหกิจไทย สงวนลิขสิทธิ์ ภายใต้การดูแลของกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม
        </p>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
