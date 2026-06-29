คุณเป็น Senior Frontend ที่ทำงานบนโปรเจค Angular "dad-rental-portal" (โฟลเดอร์ Web/ClientApp)
ช่วยแก้/สร้างหน้าจอ Design ตาม requirement ด้านล่าง โดยยึด convention ของโปรเจคอย่างเคร่งครัด

## บริบทโปรเจค (ห้ามฝ่าฝืน)
- Angular standalone component เท่านั้น (ไม่ใช้ NgModule) + ChangeDetectionStrategy.OnPush ทุกตัว
- ใช้ Signal (signal/computed) แทน BehaviorSubject เมื่อทำได้
- TypeScript strict, ห้ามใช้ `any` (ใช้ type จริงหรือ unknown แล้ว narrow)
- HTTP ต้องเรียกผ่าน Service เท่านั้น (inject ด้วย inject()), ห้ามเรียกใน component ตรงๆ
- Observable ทุกตัวต้อง unsubscribe ด้วย takeUntilDestroyed() หรือ async pipe
- Reactive Forms แบบ typed FormGroup (FormBuilder)
- ห้ามแก้ไฟล์ใน node_modules, ห้าม hardcode สี hex ใน template (ใช้ Tailwind token)
- Label ทั้งหมดเป็นภาษาไทย, รองรับ responsive sm/md/lg

## ใช้ shared component / directive ที่มีอยู่แล้วเสมอ (อย่าเขียน PrimeNG ดิบซ้ำ)
import จาก '@app/shared/components':
- โครงหน้า: <app-page-header>, <app-toolbar>, <app-card header="..." [collapsible]="true">
- ฟอร์ม (ControlValueAccessor, ใช้ formControlName): <app-textbox>, <app-textarea>,
  <app-inputnumber>, <app-password>, <app-inputmask>, <app-select>, <app-multiselect>,
  <app-radiobutton>, <app-checkbox>, <app-toggleswitch>, <app-togglebutton>,
  <app-selectbutton>, <app-datepicker>, <app-fileupload>, <app-file-attachment>
- ตาราง: <p-table appTable> (TableDefaultsDirective) + lazy load, <app-no-data layout="table">
- ปุ่ม action มาตรฐาน: <p-button appAction="add|save|export|cancel"> (ButtonActionDirective)
- สถานะ empty/loading ใช้ <app-no-data>

## Layout / Tailwind token ที่ใช้ในโปรเจค
- คอนเทนเนอร์หน้า: <div class="flex flex-col gap-xl">
- กริดฟอร์ม 2 คอลัมน์: <div class="grid grid-cols-1 md:grid-cols-2 gap-x-md gap-y-4 items-start">
- ใช้ token gap-xl / gap-md / gap-x-md (อย่าใช้ค่า px เอง)
- class ตารางพิเศษ: dad-table-action, dad-table-action--danger, dad-table-empty-row

## ไฟล์อ้างอิง (ใช้เป็นแม่แบบ ลอกแพทเทิร์นมา)
- List/ค้นหา+ตาราง: src/app/feature/demo/demo01/pages/list/demo01-list.component.{ts,html}
- Form/รายละเอียด: src/app/feature/demo/demo01/pages/form/demo01-form.component.{ts,html}
- Service: src/app/feature/demo/demo01/services/demo01.service.ts
- Model: src/app/feature/demo/demo01/models/demo01.model.ts
- มาตรฐานทั้งหมดอยู่ใน CONTRIBUTING.md (อ่านหัวข้อ 2 และ 3 ก่อนเริ่ม)

## โครงสร้าง/การตั้งชื่อ (ตาม CONTRIBUTING.md)
- ไฟล์ kebab-case, Class PascalCase, ตัวแปร camelCase
- วางไฟล์ที่ src/app/feature/[module]/{pages,services,models,components}
- route slug = program code ตัวพิมพ์เล็ก (เช่น EREDH01 -> 'eredh01')

====================  REQUIREMENT  ====================
- หน้าจอ / Program code: [เช่น EREDH01 — Dashboard service status]
- ไฟล์ที่ต้องแก้/สร้าง: [path ไฟล์ เช่น feature/dh/...]
- ประเภทหน้า: [ ] ค้นหา+ตาราง (list)  [ ] ฟอร์ม (form/detail)  [ ] อื่นๆ: ___
- สิ่งที่ต้องแก้ตาม req:
  1. [เช่น เพิ่มฟิลด์ "วันที่สิ้นสุดสัญญา" เป็น datepicker ใต้ฟิลด์วันที่เริ่ม]
  2. [เช่น เพิ่มคอลัมน์ "ผู้เช่า" ในตาราง sort ได้]
  3. [เช่น ปุ่ม Export ให้ disabled เมื่อไม่มีข้อมูล]
- กฎ validation / business rule (ถ้ามี): [...]
- Mockup/Figma อ้างอิง (ถ้ามี): [ลิงก์หรือคำอธิบาย]

## สิ่งที่ต้องส่งกลับ
1. โค้ดที่แก้แล้วเป็นรายไฟล์ (ระบุ path) พร้อม diff หรือไฟล์เต็ม
2. อธิบายสั้นๆ ว่าแก้อะไรในแต่ละไฟล์
3. ระบุจุดที่อาจกระทบ component/service อื่น
4. อย่าแก้นอกขอบเขต req, อย่าลบโค้ด/คอมเมนต์เดิมที่ไม่เกี่ยวข้อง

## Checklist ก่อนตอบ (ยืนยันให้ครบ)
[ ] standalone + OnPush  [ ] ไม่มี any  [ ] ใช้ shared component แทน PrimeNG ดิบ
[ ] ใช้ Tailwind token (ไม่มี hex/px ลอย)  [ ] label ไทย + responsive
[ ] HTTP ผ่าน service + takeUntilDestroyed  [ ] ไม่แตะ node_modules