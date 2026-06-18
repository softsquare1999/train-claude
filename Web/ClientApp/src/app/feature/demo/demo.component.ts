import { Component, inject } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

// Form
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { CheckboxModule } from 'primeng/checkbox';
import { ColorPickerModule } from 'primeng/colorpicker';
import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IftaLabelModule } from 'primeng/iftalabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputOtpModule } from 'primeng/inputotp';
import { InputTextModule } from 'primeng/inputtext';
import { KnobModule } from 'primeng/knob';
import { ListboxModule } from 'primeng/listbox';
import { MultiSelectModule } from 'primeng/multiselect';
import { PasswordModule } from 'primeng/password';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { TextareaModule } from 'primeng/textarea';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TreeSelectModule } from 'primeng/treeselect';

// Button
import { ButtonModule } from 'primeng/button';
import { SpeedDialModule } from 'primeng/speeddial';
import { SplitButtonModule } from 'primeng/splitbutton';

// Data
import { DataViewModule } from 'primeng/dataview';
import { OrderListModule } from 'primeng/orderlist';
import { PaginatorModule } from 'primeng/paginator';
import { PickListModule } from 'primeng/picklist';
import { TableModule } from 'primeng/table';
import { TimelineModule } from 'primeng/timeline';
import { TreeModule } from 'primeng/tree';
import { TreeTableModule } from 'primeng/treetable';

// File
import { FileUploadModule } from 'primeng/fileupload';

// Menu
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { ContextMenuModule } from 'primeng/contextmenu';

// Overlay
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { PopoverModule } from 'primeng/popover';
import { DrawerModule } from 'primeng/drawer';
import { TooltipModule } from 'primeng/tooltip';

// Messages
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';

// Media
import { CarouselModule } from 'primeng/carousel';
import { ImageModule } from 'primeng/image';
import { GalleriaModule } from 'primeng/galleria';

// Panel / Layout
import { AccordionModule } from 'primeng/accordion';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { PanelModule } from 'primeng/panel';
import { SplitterModule } from 'primeng/splitter';
import { StepperModule } from 'primeng/stepper';
import { StepsModule } from 'primeng/steps';
import { TabsModule } from 'primeng/tabs';
import { ToolbarModule } from 'primeng/toolbar';
import { ScrollPanelModule } from 'primeng/scrollpanel';

// Misc
import { AnimateOnScrollModule } from 'primeng/animateonscroll';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { BadgeModule } from 'primeng/badge';
import { BlockUIModule } from 'primeng/blockui';
import { ChipModule } from 'primeng/chip';
import { InplaceModule } from 'primeng/inplace';
import { MeterGroupModule } from 'primeng/metergroup';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';

import { MessageService, ConfirmationService, MenuItem, TreeNode } from 'primeng/api';
import { CardComponent } from '../../shared/components/card/card.component';
import { TextboxComponent } from '../../shared/components/textbox/textbox.component';
import { TextareaComponent } from '../../shared/components/textarea/textarea.component';
import { InputNumberComponent } from '../../shared/components/inputnumber/inputnumber.component';
import { SelectComponent } from '../../shared/components/select/select.component';
import { RadioButtonComponent } from '../../shared/components/radiobutton/radiobutton.component';
import { CheckboxComponent } from '../../shared/components/checkbox/checkbox.component';
import { ToggleSwitchComponent } from '../../shared/components/toggleswitch/toggleswitch.component';
import { SelectButtonComponent } from '../../shared/components/selectbutton/selectbutton.component';
import { ToggleButtonComponent } from '../../shared/components/togglebutton/togglebutton.component';
import { DatePickerComponent } from '../../shared/components/datepicker/datepicker.component';
import { MultiSelectComponent } from '../../shared/components/multiselect/multiselect.component';

interface DemoItem { id: number; name: string; code: string; }

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [
    CommonModule, DecimalPipe, FormsModule, ReactiveFormsModule,
    // Form
    AutoCompleteModule, CascadeSelectModule, CheckboxModule, ColorPickerModule,
    DatePickerModule, FloatLabelModule, IftaLabelModule, IconFieldModule, InputIconModule,
    InputGroupModule, InputGroupAddonModule, InputMaskModule, InputNumberModule,
    InputOtpModule, InputTextModule, KnobModule, ListboxModule, MultiSelectModule,
    PasswordModule, RadioButtonModule, RatingModule, SelectModule, SelectButtonModule,
    SliderModule, TextareaModule, ToggleButtonModule, ToggleSwitchModule, TreeSelectModule,
    // Button
    ButtonModule, SpeedDialModule, SplitButtonModule,
    // Data
    DataViewModule, OrderListModule, PaginatorModule, PickListModule,
    TableModule, TimelineModule, TreeModule, TreeTableModule,
    // File
    FileUploadModule,
    // Menu
    BreadcrumbModule, MenuModule, MenubarModule, PanelMenuModule,
    TieredMenuModule, ContextMenuModule,
    // Overlay
    ConfirmDialogModule, DialogModule, PopoverModule, DrawerModule, TooltipModule,
    // Messages
    MessageModule, ToastModule,
    // Media
    CarouselModule, ImageModule, GalleriaModule,
    // Panel / Layout
    AccordionModule, DividerModule, FieldsetModule, PanelModule,
    SplitterModule, StepperModule, StepsModule, TabsModule, ToolbarModule, ScrollPanelModule,
    // Misc
    AnimateOnScrollModule, AvatarModule, AvatarGroupModule, BadgeModule, BlockUIModule,
    ChipModule, InplaceModule, MeterGroupModule, ProgressBarModule, ProgressSpinnerModule,
    SkeletonModule, TagModule,
    CardComponent,
    TextboxComponent,
    TextareaComponent,
    InputNumberComponent,
    SelectComponent,
    RadioButtonComponent,
    CheckboxComponent,
    ToggleSwitchComponent,
    SelectButtonComponent,
    ToggleButtonComponent,
    DatePickerComponent,
    MultiSelectComponent,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './demo.component.html',
})
export class DemoComponent {
  private readonly fb             = inject(FormBuilder);
  private readonly messageService = inject(MessageService);
  private readonly confirmService = inject(ConfirmationService);

  // ── Form state ────────────────────────────────────────
  form = this.fb.group({
    text:     [''],
    number:   [0],
    textarea: [''],
    password: [''],
    select:   [null],
  });

  textboxForm = this.fb.group({
    name:  ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.email]],
    code:  ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_-]+$/)]],
  });

  sharedForm = this.fb.group({
    department:  [null as string | null, [Validators.required]],
    gender:      [null as string | null, [Validators.required]],
    active:      [false,                 [Validators.requiredTrue]],
    status:      [false],
    priority:    [null as string | null],
    notify:      [false],
    startDate:   [null as Date | null,   [Validators.required]],
    endDate:     [null as Date | null],
  });

  textareaForm = this.fb.group({
    remark:  ['', [Validators.required]],
    address: [''],
  });

  numberForm = this.fb.group({
    qty:      [null as number | null, [Validators.required]],
    price:    [null as number | null],
    amount:   [null as number | null],
  });

  textValue         = '';
  textareaValue     = '';
  numberValue       = 42;
  numberDecimalEnabled = true;
  maskValue         = '';
  otpValue          = '';
  passwordValue     = '';
  ratingValue       = 3;
  colorValue        = '#003878';
  dateValue: Date | null      = null;
  dateRangeValue: Date[] | null = null;
  timeValue: Date | null      = null;
  checkboxValue        = true;
  checkbox2Value       = false;
  radioValue        = 'A';
  toggleButtonValue    = false;
  toggleSwitchValue   = true;
  componentButtonValue = true;
  selectValue: string | null = null;
  multiSelectValue: string[]       = [];
  listboxValue: string | null = null;
  selectButtonValue    = 'M';
  autocompleteValue: string | null     = null;
  autocompleteSuggestions: string[]  = [];
  treeSelectValue: unknown   = null;
  knobValue   = 65;
  sliderValue = 40;
  cascadeValue: unknown = null;
  cascadeOptions: any[] = [
    { label: 'กรุงเทพฯ',  code: 'BKK', cities: [
      { label: 'บางรัก',  code: 'BAR' },
      { label: 'พระนคร', code: 'PKN' },
      { label: 'สาทร',   code: 'SAT' },
    ]},
    { label: 'เชียงใหม่', code: 'CNX', cities: [
      { label: 'เมืองเชียงใหม่', code: 'MCN' },
      { label: 'สันกำแพง',       code: 'SKP' },
    ]},
    { label: 'ขอนแก่น', code: 'KKN', cities: [
      { label: 'เมืองขอนแก่น', code: 'MKK' },
      { label: 'บ้านไผ่',      code: 'BNP' },
    ]},
  ];

  commonOptions = [
    { label: '001 : ตัวเลือกที่ 1', value: 'A' },
    { label: '002 : ตัวเลือกที่ 2', value: 'B' },
    { label: '003 : ตัวเลือกที่ 3', value: 'C' },
    { label: '004 : ตัวเลือกที่ 4', value: 'D' },
  ];

  genderOptions = [
    { label: 'ชาย', value: 'M' },
    { label: 'หญิง', value: 'F' },
    { label: 'อื่นๆ', value: 'O' },
  ];

  treeSelectNodes: TreeNode[] = [
    { label: 'Documents', icon: 'pi pi-folder', children: [
      { label: 'Work', icon: 'pi pi-folder', children: [
        { label: 'Report.xlsx', icon: 'pi pi-file' },
        { label: 'Budget.xlsx', icon: 'pi pi-file' },
      ]},
      { label: 'Personal', icon: 'pi pi-folder' },
    ]},
    { label: 'Pictures', icon: 'pi pi-images' },
  ];

  onAutocompleteSearch(e: { query: string }): void {
    const cities = ['กรุงเทพฯ','เชียงใหม่','ขอนแก่น','นครราชสีมา','สงขลา','ชลบุรี','ภูเก็ต'];
    this.autocompleteSuggestions = cities.filter(c => c.toLowerCase().includes(e.query.toLowerCase()));
  }

  // ── Button state ──────────────────────────────────────
  speedDialItems: MenuItem[] = [
    { label: 'Add',    icon: 'pi pi-plus',  command: () => this.toast('success','เพิ่มแล้ว') },
    { label: 'Update', icon: 'pi pi-refresh',command: () => this.toast('info','อัพเดทแล้ว') },
    { label: 'Delete', icon: 'pi pi-trash',  command: () => this.toast('warn','ลบแล้ว') },
  ];

  splitItems: MenuItem[] = [
    { label: 'อัพเดท', icon: 'pi pi-refresh', command: () => this.toast('info','อัพเดท') },
    { label: 'ลบ',     icon: 'pi pi-trash',   command: () => this.toast('warn','ลบ') },
    { separator: true },
    { label: 'Export', icon: 'pi pi-file-export', command: () => this.toast('info','Export') },
  ];

  // ── Data state ────────────────────────────────────────
  private readonly _statuses = [
    { status:'pending',  statusClass:'status-pending',  statusLabel:'รออนุมัติ' },
    { status:'approved', statusClass:'status-approved', statusLabel:'อนุมัติ' },
    { status:'rejected', statusClass:'status-rejected', statusLabel:'ไม่อนุมัติ' },
    { status:'active',   statusClass:'status-active',   statusLabel:'ใช้งาน' },
    { status:'draft',    statusClass:'status-draft',    statusLabel:'แบบร่าง' },
  ];
  private readonly _names = [
    'นาย สมชาย ใจดี','นาง สมหญิง มีสุข','นาย ตัวอย่าง ระบบ','นาง สาว ทดสอบ',
    'นาย ทดสอบ ระบบ','นาง มาลี ดีใจ','นาย สมพงษ์ รักไทย','นาง นวล จันทร์แดง',
    'นาย ชัย สิริวัฒน์','นาง สาว อรนุช พงศ์พันธุ์','นาย ประสิทธิ์ วงศ์ชนะ',
    'นาง ลัดดา สุขสม','นาย วิชัย รุ่งเรือง','นาง พรทิพย์ งามพริ้ง','นาย อนุชา สง่า',
  ];
  private readonly _amounts = [15000,22500,8000,31000,12500,18700,45200,9800,
                                 27300,6500,52000,14100,38900,7200,29600];

  tableData = this._names.map((name, i) => ({
    no:   i + 1,
    docNo:`DOC-${String(i + 1).padStart(3,'0')}`,
    name,
    amount: this._amounts[i],
    ...this._statuses[i % 5],
  }));

  // Table 1 — Basic + Sort + Paginator + Search
  table1ShowPaginator = true;
  table1SearchEnabled   = false;
  table1SearchQuery = '';
  get table1Data() {
    if (!this.table1SearchEnabled || !this.table1SearchQuery.trim()) return this.tableData;
    const q = this.table1SearchQuery.toLowerCase();
    return this.tableData.filter(r =>
      r.docNo.toLowerCase().includes(q) || r.name.toLowerCase().includes(q)
    );
  }

  // Table 2 — Checkbox + Search
  table2Selected: any[] = [];
  table2SearchQuery = '';
  get table2Data() {
    if (!this.table2SearchQuery.trim()) return this.tableData;
    const q = this.table2SearchQuery.toLowerCase();
    return this.tableData.filter(r =>
      r.docNo.toLowerCase().includes(q) || r.name.toLowerCase().includes(q)
    );
  }

  // Table 3 — scroll dimensions
  table3ScrollWidth  = 900;
  table3ScrollHeight = 300;

  exportCsv(): void {
    const headers = ['No', 'เลขที่เอกสาร', 'ชื่อ', 'จำนวนเงิน', 'สถานะ'];
    const rows = this.tableData.map(r =>
      [r.no, r.docNo, `"${r.name}"`, r.amount, r.statusLabel].join(',')
    );
    const csv = '﻿' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'table-export.csv';
    a.click();
    this.toast('success', 'Export CSV แล้ว');
  }

  sourceList: DemoItem[] = [
    { id:1, name:'รายการ A', code:'A001' },
    { id:2, name:'รายการ B', code:'A002' },
    { id:3, name:'รายการ C', code:'A003' },
    { id:4, name:'รายการ D', code:'A004' },
  ];
  targetList: DemoItem[] = [];

  orderList: DemoItem[] = [
    { id:1, name:'ลำดับที่ 1', code:'X1' },
    { id:2, name:'ลำดับที่ 2', code:'X2' },
    { id:3, name:'ลำดับที่ 3', code:'X3' },
  ];

  dataViewItems = [
    { name:'พื้นที่ชั้น G โซน A', code:'A01', price:15000, status:'active'  },
    { name:'พื้นที่ชั้น 1 โซน B', code:'B01', price:22000, status:'pending' },
    { name:'พื้นที่ชั้น 2 โซน C', code:'C01', price:8500,  status:'active'  },
    { name:'พื้นที่ชั้น B1 โซน D',code:'D01', price:12000, status:'inactive'},
  ];

  treeTableNodes: TreeNode[] = [
    { data: { name: 'โซน A', type: 'Zone', size: '2,400 ตร.ม.' }, expanded: true, children: [
      { data: { name: 'ร้านค้า A01', type: 'Shop', size: '50 ตร.ม.' }},
      { data: { name: 'ร้านค้า A02', type: 'Shop', size: '60 ตร.ม.' }},
      { data: { name: 'ร้านค้า A03', type: 'Shop', size: '45 ตร.ม.' }},
    ]},
    { data: { name: 'โซน B', type: 'Zone', size: '3,200 ตร.ม.' }, children: [
      { data: { name: 'ร้านค้า B01', type: 'Shop', size: '80 ตร.ม.' }},
      { data: { name: 'ร้านค้า B02', type: 'Shop', size: '70 ตร.ม.' }},
    ]},
  ];

  treeNodes: TreeNode[] = [
    { label:'ธพส. ส่วนกลาง', icon:'pi pi-building', expanded:true, children:[
      { label:'ฝ่ายบริหารทรัพย์สิน', icon:'pi pi-briefcase', expanded:true, children:[
        { label:'แผนกจัดการพื้นที่', icon:'pi pi-map', expanded:true, children:[
          { label:'โซน A - ชั้น G', icon:'pi pi-map-marker' },
          { label:'โซน B - ชั้น 1', icon:'pi pi-map-marker' },
          { label:'โซน C - ชั้น 2', icon:'pi pi-map-marker' },
        ]},
        { label:'แผนกตรวจสอบ', icon:'pi pi-search', children:[
          { label:'ทีม Audit 1', icon:'pi pi-users' },
          { label:'ทีม Audit 2', icon:'pi pi-users' },
        ]},
      ]},
      { label:'ฝ่ายการเงิน', icon:'pi pi-dollar', children:[
        { label:'แผนกบัญชี', icon:'pi pi-file', children:[
          { label:'งานบัญชีทั่วไป', icon:'pi pi-file-edit' },
          { label:'งานบัญชีทรัพย์สิน', icon:'pi pi-file-edit' },
        ]},
        { label:'แผนกงบประมาณ', icon:'pi pi-chart-bar' },
      ]},
      { label:'ฝ่ายเทคโนโลยีสารสนเทศ', icon:'pi pi-desktop', children:[
        { label:'แผนก IT Support', icon:'pi pi-wrench' },
        { label:'แผนก System', icon:'pi pi-server' },
      ]},
    ]},
  ];

  timelineEvents = [
    { status:'สร้างเอกสาร',   icon:'pi pi-file',      date:'01/06/2569', color:'#003878' },
    { status:'ส่งอนุมัติ',    icon:'pi pi-send',       date:'02/06/2569', color:'#FAE365' },
    { status:'อนุมัติแล้ว',   icon:'pi pi-check',      date:'03/06/2569', color:'#4ea853' },
    { status:'จ่ายชำระ',     icon:'pi pi-credit-card', date:'05/06/2569', color:'#1da1f2' },
  ];


  // ── Overlay state ─────────────────────────────────────
  dialogVisible   = false;
  drawerVisible   = false;
  panelBlocked = false;

  // ── Menu state ────────────────────────────────────────
  breadcrumbItems: MenuItem[] = [
    { label:'หน้าหลัก', icon:'pi pi-home', routerLink:'/' },
    { label:'ระบบจัดการ' },
    { label:'EREMT09' },
  ];

  menuItems: MenuItem[] = [
    { label:'บันทึก',   icon:'pi pi-save',    command:() => this.toast('success','บันทึกแล้ว') },
    { label:'แก้ไข',   icon:'pi pi-pencil',   command:() => this.toast('info','แก้ไข')       },
    { separator: true },
    { label:'ลบ',      icon:'pi pi-trash',    command:() => this.toast('warn','ลบ')           },
  ];

  menubarItems: MenuItem[] = [
    { label:'ไฟล์',    icon:'pi pi-file', items:[
      { label:'ใหม่',  icon:'pi pi-plus',  command:() => this.toast('info','ใหม่') },
      { label:'เปิด',  icon:'pi pi-folder-open' },
      { separator:true },
      { label:'บันทึก',icon:'pi pi-save',  command:() => this.toast('success','บันทึก') },
    ]},
    { label:'แก้ไข',  icon:'pi pi-pencil' },
    { label:'รายงาน', icon:'pi pi-print',  command:() => this.toast('info','รายงาน') },
  ];

  panelMenuItems: MenuItem[] = [
    { label:'ระบบการเงิน', icon:'pi pi-dollar', expanded:true, items:[
      { label:'รับชำระ',    icon:'pi pi-arrow-down' },
      { label:'จ่ายชำระ',  icon:'pi pi-arrow-up'   },
    ]},
    { label:'ระบบบุคคล', icon:'pi pi-users', items:[
      { label:'ข้อมูลพนักงาน', icon:'pi pi-id-card' },
      { label:'ลาหยุด',        icon:'pi pi-calendar' },
    ]},
    { label:'ตั้งค่าระบบ', icon:'pi pi-cog' },
  ];

  contextMenuItems: MenuItem[] = [
    { label:'แก้ไข',  icon:'pi pi-pencil' },
    { label:'คัดลอก', icon:'pi pi-copy'   },
    { separator: true },
    { label:'ลบ',     icon:'pi pi-trash', styleClass:'text-red-500' },
  ];

  // ── Misc ─────────────────────────────────────────────
  meterItems = [
    { label:'ที่ว่าง',    value:30, color:'#4ea853' },
    { label:'กำลังใช้',   value:50, color:'#fb9200' },
    { label:'จองแล้ว',   value:20, color:'#003878'  },
  ];

  carouselItems = [
    { name:'อาคาร A', image:'https://primefaces.org/cdn/primeng/images/demo/nature/nature1.jpg' },
    { name:'อาคาร B', image:'https://primefaces.org/cdn/primeng/images/demo/nature/nature2.jpg' },
    { name:'อาคาร C', image:'https://primefaces.org/cdn/primeng/images/demo/nature/nature3.jpg' },
  ];

  galleriaImages = [
    { src:'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria1.jpg', alt:'ภาพ 1' },
    { src:'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria2.jpg', alt:'ภาพ 2' },
    { src:'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria3.jpg', alt:'ภาพ 3' },
  ];

  inplaceEditActive = false;
  paginatorFirst = 0;
  paginatorRows  = 5;
  stepsItems: MenuItem[] = [
    { label: 'ข้อมูลทั่วไป' },
    { label: 'แนบเอกสาร' },
    { label: 'ยืนยันข้อมูล' },
    { label: 'เสร็จสิ้น' },
  ];
  stepsActiveIndex = 0;

  // ── Helpers ───────────────────────────────────────────
  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }

  showConfirm(): void {
    this.confirmService.confirm({
      message: 'กรุณายืนยันการลบข้อมูล !',
      header:  'ยืนยัน',
      icon:    'pi pi-exclamation-triangle',
      acceptLabel: 'ยืนยัน',
      rejectLabel: 'ยกเลิก',
      accept: () => this.toast('success', 'ลบแล้ว'),
    });
  }

  toggleBlock(): void {
    this.panelBlocked = !this.panelBlocked;
    if (this.panelBlocked) setTimeout(() => { this.panelBlocked = false; }, 3000);
  }

  onPageChange(e: { first?: number; rows?: number }): void {
    this.paginatorFirst = e.first ?? 0;
    this.paginatorRows  = e.rows  ?? 5;
  }
}
