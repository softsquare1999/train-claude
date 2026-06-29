# Shared Components — DAD Rental Portal

Component กลาง (standalone) ที่ห่อ PrimeNG ไว้ เพื่อให้หน้างานทุกหน้าใช้รูปแบบ **label / required / error ภาษาไทย** ที่เหมือนกัน
และลดโค้ดซ้ำในแต่ละ feature

> **กติกา:** หน้างานจริง **ใช้ shared wrapper ก่อนเสมอ** — ใช้ PrimeNG ดิบเฉพาะกรณีที่ยังไม่มี wrapper รองรับ
> ตัวอย่างการใช้งานครบทุกตัวดูได้ที่หน้า `/demo` (feature/demo)

---

## วิธี import

```ts
// แนะนำ: ผ่าน barrel
import { TextboxComponent, SelectComponent } from '../../shared/components';

// หรือ import ตรงไฟล์ก็ได้
import { TextboxComponent } from '../../shared/components/textbox/textbox.component';
```

แต่ละตัวเป็น `standalone: true` — ใส่ใน `imports: []` ของ component ที่ใช้ได้เลย

---

## รายการ component

### Layout / โครงสร้าง

| selector | ไฟล์ | ใช้ทำอะไร |
|----------|------|-----------|
| `app-card` | card | กล่อง card + header + icon (`<ng-content>`); `collapsible` เปิดปุ่มย่อ/ขยาย + `[(collapsed)]` |
| `app-program-title` | program-title | หัวเรื่องหน้า (`<ng-content>`) |
| `app-toolbar` | toolbar | แถบเครื่องมือ + ปุ่มย้อนกลับ (`[backPath]`) |
| `app-no-data` | no-data | สถานะ "ไม่พบข้อมูล" (empty state) — `message` `icon`; ใช้ใน `emptymessage` ของ p-table |
| `app-page-header` | page-header | แถบหัวข้อหน้า (title bar) — `title` · `showActions` (ซ่อน/แสดงปุ่มขวา) · `spaced` · `showFavorite` + `favoriteKey` (ปุ่มรายการโปรด); ปุ่มใส่ผ่าน `<ng-content>` |
| `app-dad-loading` | loading | สปินเนอร์โหลด + โลโก้ DAD — `logoSrc` `logoAlt` `ariaLabel` |
| `app-dad-loading-overlay` | loading | overlay เต็มจอที่ผูกกับ `LoadingService` (โชว์อัตโนมัติเมื่อ `loading.visible()`) — วางครั้งเดียวที่ root |

### Form controls (รองรับ `formControlName` / `[(ngModel)]`)

ทุกตัวเป็น `ControlValueAccessor` — แสดง `*` อัตโนมัติเมื่อมี `Validators.required` และขึ้น error ไทยเมื่อ touched/dirty

| selector | ไฟล์ | input หลัก |
|----------|------|-----------|
| `app-textbox` | textbox | `label` `placeholder` `preventSpace` `disabled` |
| `app-textarea` | textarea | `label` `placeholder` `rows` `disabled` |
| `app-number` | inputnumber | `label` `mode('decimal'\|'currency')` `decimal` `fractionDigits` `currency` `disabled` |
| `app-password` | password | `label` `placeholder` `feedback` `toggleMask` `disabled` |
| `app-inputmask` | inputmask | `label` `mask` `placeholder` `disabled` |
| `app-select` | select | `label` `options` `optionLabel` `optionValue` `placeholder` `showClear` `disabled` |
| `app-multiselect` | multiselect | `label` `options` `maxSelectedLabels` `placeholder` `disabled` |
| `app-radiobutton` | radiobutton | `label` `options` `disabled` |
| `app-checkbox` | checkbox | `label` `checkboxLabel` `disabled` |
| `app-toggleswitch` | toggleswitch | `label` `onText` `offText` `disabled` |
| `app-togglebutton` | togglebutton | `label` `onLabel` `offLabel` `disabled` |
| `app-selectbutton` | selectbutton | `label` `options` `disabled` |
| `app-datepicker` | datepicker | `label` `selectionMode('single'\|'range')` `placeholder` `disabled` |
| `app-fileupload` | fileupload | `label` `accept` `maxFileSize` `multiple` `mode('basic'\|'advanced')` `disabled` (ค่าเป็น `File[]`) |
| `app-file-attachment` | file-attachment | `title` `maxFileSizeMb` `acceptedExtensions` `maxFileNameLength` `multiple` `collapsible` `rows` `infoMessage` `viewOnly` `flat` `disabled`; outputs `downloadExisting` `removeExisting` (ค่าเป็น `AttachmentItem[]` = `File` ใหม่ \| `ExistingAttachment` จาก server) |

### ตัวอย่าง

```html
<form [formGroup]="form">
  <app-textbox formControlName="name" label="ชื่อ-นามสกุล" placeholder="กรอกชื่อ" />
  <app-select formControlName="dept" label="แผนก" [options]="deptOptions" />
  <app-inputmask formControlName="phone" label="เบอร์โทร" mask="999-999-9999" />
  <app-fileupload formControlName="files" label="เอกสารแนบ" accept=".pdf,.docx" [multiple]="true" />
</form>
```

```ts
form = this.fb.group({
  name:  ['', [Validators.required, Validators.minLength(3)]],
  dept:  [null, [Validators.required]],
  phone: ['', [Validators.required]],
  files: [[] as File[], [Validators.required]],
});
```

### app-file-attachment — กล่องแนบไฟล์ (drag-drop + ตาราง)

กล่องแนบไฟล์เต็มรูปแบบ (เป็น card ในตัว — **ไม่ต้องครอบ `app-card` ซ้ำ**) มี: แถบเงื่อนไข, dropzone ลากวาง, ตารางรายการไฟล์ + ลบ + แบ่งหน้า
ตรวจ ชนิดไฟล์ / ขนาดต่อไฟล์ / ความยาวชื่อไฟล์ อัตโนมัติ แล้วแจ้ง error ผ่าน toast

```html
<!-- inline -->
<app-file-attachment formControlName="attachments" />

<!-- ในรูปแบบ dialog -->
<p-button label="แนบเอกสาร" icon="pi pi-paperclip" (onClick)="visible = true" />
<p-dialog header="แนบเอกสาร" [(visible)]="visible" [modal]="true" [style]="{ 'width': '820px' }">
  <app-file-attachment [(ngModel)]="files" [collapsible]="false"
    [maxFileSizeMb]="100" [acceptedExtensions]="['.pdf','.xlsx','.docx']" [maxFileNameLength]="50" />
  <ng-template pTemplate="footer">
    <p-button label="ยกเลิก" [outlined]="true" severity="secondary" (onClick)="visible = false" />
    <p-button label="ยืนยัน" (onClick)="visible = false" />
  </ng-template>
</p-dialog>
```

**โหมดแก้ไข (มีไฟล์เดิมจาก server)** — ค่าของ control เป็น `AttachmentItem[]` คือ `File` (เพิ่งเลือก) ปนกับ `ExistingAttachment` (`{ id, name, size, contentType? }`) ที่โหลดมาจาก server ได้
ไฟล์เดิมจะมีปุ่มดาวน์โหลด/ลบแยก แล้ว emit ผ่าน `downloadExisting` / `removeExisting` ให้ฝั่งหน้างานจัดการเอง:

```html
<app-file-attachment formControlName="attachments"
  (downloadExisting)="onDownload($event)" (removeExisting)="onRemoveExisting($event)" />
```
```ts
// prefill ไฟล์เดิม: ใส่ ExistingAttachment[] ลง control ได้ตรง ๆ
this.form.patchValue({ attachments: doc.files });   // doc.files: ExistingAttachment[]
```

ใช้ `[viewOnly]="true"` เพื่อโชว์รายการไฟล์อย่างเดียว (ซ่อน dropzone/ปุ่มลบ) และ `[flat]="true"` เมื่อไม่ต้องการกรอบ card ในตัว

---

## Layout & Grid

ใช้ design token จาก [tailwind.config.js](../../../../tailwind.config.js) เสมอ แทนค่าดิบ:
- ระยะห่าง: `gap-md` `mb-lg` `p-lg` (xs=4 sm=8 md=16 lg=24 xl=32) — **อย่าใช้** `gap-4`/`mb-[16px]`
- สี: `text-primary` `text-on-surface` `text-on-surface-variant` `bg-surface` — **อย่าใช้** `text-[#003878]`
- ตัวอักษร: `text-headline-sm` `text-title-md` `text-body-sm` `text-label-sm`

### กรอบหน้า (page frame)
ครอบเนื้อหาทั้งหน้าด้วย `.page-card` (surface ขาว + เงา + มุมโค้ง) เพื่อแยกจากพื้นหลัง shell สีเทา:
```html
<div class="page-card">
  <div class="page-card__header text-headline-sm text-on-surface">ชื่อหน้า</div>
  <!-- เนื้อหา -->
</div>
```
> หน้าที่ใช้ `<p-card>` ครอบอยู่แล้ว (เช่น demo01) ไม่ต้องใส่ `.page-card` ซ้ำ

### ขนาด Modal (p-dialog)
ใช้ขนาดมาตรฐานผ่าน `styleClass` แทนการ hardcode `[style]="{width:...}"` เพื่อให้ทุก modal ขนาดไปทางเดียวกัน
(width คงที่ตาม size แต่ไม่เกิน 95vw — จอเล็กย่ออัตโนมัติ)

| class | width | ใช้กับ |
|-------|-------|--------|
| `modal-sm`   | 420px  | ยืนยัน/แจ้งเตือนสั้น ๆ |
| `modal-md`   | 600px  | ฟอร์มทั่วไป |
| `modal-lg`   | 820px  | ฟอร์มใหญ่ / แนบไฟล์ / ตาราง |
| `modal-xl`   | 1140px | เนื้อหากว้างมาก |
| `modal-full` | 95vw   | เต็มจอ |

```html
<p-dialog header="แนบเอกสาร" [(visible)]="visible" [modal]="true" styleClass="modal-lg"> … </p-dialog>
```

### ตาราง (p-table) — directive `appTable` (default กลาง)
ใส่ `appTable` ที่ `<p-table>` แล้ว**ไม่ต้องกำหนด** rowsPerPageOptions / showCurrentPageReport / currentPageReportTemplate เอง:
- `rowsPerPageOptions` = 5, 10, 20, 30, … , 200
- รายงานหน้า = "แสดง {first} ถึง {last} จาก {totalRecords} รายการ"

```html
<p-table appTable [value]="data" [paginator]="true" [rows]="5" styleClass="p-datatable-sm"> … </p-table>
```
(แก้ค่ากลางได้ที่ [shared/constants/table.constants.ts](../constants/table.constants.ts) — มีผลทุกตารางที่ใช้ `appTable`)

### ตาราง (p-table) — จัดตำแหน่ง/ขนาดคอลัมน์ด้วย Tailwind
global style ของตาราง **ไม่บังคับ text-align แล้ว** → คุมตำแหน่งข้อความและขนาดคอลัมน์ที่ `<th>`/`<td>` ด้วย Tailwind class ได้เลย (ไม่ต้องใช้ `style=""`)

| ต้องการ | class |
|---------|-------|
| ชิดซ้าย / กลาง / ขวา | `text-start` · `text-center` · `text-end` |
| กำหนดความกว้างคอลัมน์ | `w-[90px]` `w-24` `min-w-[180px]` `w-[15%]` |

```html
<th class="w-[90px] text-start">ลำดับ</th>
<th class="text-start">ชื่อเอกสาร</th>
<th class="w-[120px] text-end">จำนวนเงิน</th>
<th class="w-[80px] text-center">จัดการ</th>
…
<td class="text-end">{{ row.amount | number:'1.2-2' }}</td>
```
> ต้องใส่ class ทั้งที่ `<th>` และ `<td>` ของคอลัมน์นั้นให้ตรงกัน (default: th กลาง, td ซ้าย ตามมาตรฐาน browser)

### ระบบ Grid

| ต้องการ | ใช้ |
|---------|-----|
| ฟอร์ม 2 คอลัมน์เท่ากัน (เคสทั่วไป) | `class="form-grid-2"` |
| คุมความกว้างได้อิสระ (12 คอลัมน์) | container `class="form-grid"` + ลูกใส่ `col-span-12 md:col-span-6` (รวม = 12) |

```html
<!-- 12-col: 6 + 3 + 3 = 12 แล้วแถวถัดไปเต็มความกว้าง -->
<div [formGroup]="form" class="form-grid">
  <app-password   class="col-span-12 md:col-span-6" formControlName="password" ... />
  <app-inputmask  class="col-span-12 md:col-span-3" formControlName="phone" ... />
  <app-inputmask  class="col-span-12 md:col-span-3" formControlName="idCard" ... />
  <app-fileupload class="col-span-12"               formControlName="attachment" ... />
</div>
```
จอ < 768px ทุกฟิลด์เต็มแถวอัตโนมัติ

## Directives & utilities

นอกจาก component แล้ว barrel ([`index.ts`](./index.ts)) ยัง export directive/util กลางที่ใช้บ่อยในหน้างาน:

### `appAction` — สีปุ่มมาตรฐานตามชนิดงาน (button-action.directive)
ใส่ `appAction="..."` ที่ `<p-button>` แล้ว directive จะตั้ง `severity`/`outlined`/`icon` ให้อัตโนมัติ — ไม่ต้องจำว่าปุ่มไหนใช้สีอะไร
(ถ้าระบุ `severity`/`outlined`/`icon` เองบนปุ่ม จะถือว่าตั้งใจ override)

| ชนิด | สี/สไตล์ | icon เริ่มต้น |
|------|----------|----------------|
| `save` `confirm` `search` `add` | primary | `pi-save` / `pi-check` / `pi-search` / `pi-plus` |
| `export` | info (ฟ้า) | `pi-file-export` |
| `cancel` `delete` | danger (แดง) outlined | `pi-times` / `pi-trash` |
| `back` | secondary (เทา) outlined | `pi-undo` |

```html
<p-button appAction="save"   label="บันทึก" />
<p-button appAction="cancel" label="ยกเลิก" />
<p-button appAction="delete" label="ลบ" />
```

### `appValidateOnSubmit` — ตรวจฟอร์มตอน submit (validate-on-submit.directive)
ใส่ที่ `<form [formGroup]="...">` แล้วเมื่อ submit ฟอร์มที่ invalid จะ `markAllAsTouched()` (โชว์ error ทุกช่อง) + เลื่อนหน้าไปช่องแรกที่ผิดให้อัตโนมัติ

```html
<form [formGroup]="form" appValidateOnSubmit (ngSubmit)="save()">…</form>
```

### form-validation util
ถ้าต้อง validate เองในโค้ด (เช่น submit จากปุ่มนอกฟอร์ม) ใช้ฟังก์ชันจาก [`utils/form-validation.util.ts`](../utils/form-validation.util.ts):

| ฟังก์ชัน | ทำอะไร |
|----------|--------|
| `markTouchedAndScroll(control, scope?)` | mark touched + เลื่อนไปช่องแรกที่ผิด, คืน `true` เมื่อ form valid |
| `scrollToFirstInvalid(scope?)` | เลื่อน/โฟกัสไปช่อง `.ng-invalid` แรกใน scope (ข้ามการเปิด dropdown/calendar) |

```ts
save() {
  if (!markTouchedAndScroll(this.form, this.host.nativeElement)) return;  // หยุดถ้า invalid
  // … บันทึก
}
```

---

## มาตรฐานการสร้าง wrapper ใหม่

ยึด [`inputnumber.component.ts`](./inputnumber/inputnumber.component.ts) เป็นต้นแบบ (canonical pattern) — ทุก form-control wrapper ต้อง:

1. **เป็น `standalone` + implement `ControlValueAccessor`** และผูกตัวเองเข้ากับ `NgControl` ใน constructor:
   ```ts
   protected readonly ngControl = inject(NgControl, { optional: true, self: true });
   constructor() { if (this.ngControl) this.ngControl.valueAccessor = this; }
   ```
2. **ตรวจ required อัตโนมัติด้วย `ngDoCheck`** (รัน validator กับค่าว่างแล้วเช็ค `required`) เพื่อโชว์ `*`
3. **โครง template มาตรฐาน:** `<div class="field">` → `<label>` + `<span class="required">*</span>` → control → `<small class="text-red-500 ...">` แสดง error ไทย
4. **รองรับ `disabled`** ทั้งแบบ attribute และ `setDisabledState`
5. **ใช้ `let _uid` + `[inputId]="uid"`** เพื่อผูก label กับ control ให้ไม่ชนกัน
6. error message เป็น **ภาษาไทย** ตาม key ที่พบบ่อย (`required`/`email`/`minlength`/`maxlength`/`pattern`/`min`/`max`)

class ที่ reuse ได้จาก `styles.scss`: `.field`, `.required`, `.form-grid-2`, `.btn-grid`, `.status-*`, `.demo-info-bar`

> เมื่อเพิ่ม wrapper ใหม่ อย่าลืม export ใน [`index.ts`](./index.ts) และเพิ่มตัวอย่างในหน้า `/demo`
