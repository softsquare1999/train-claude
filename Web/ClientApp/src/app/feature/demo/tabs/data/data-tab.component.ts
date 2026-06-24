import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { TreeModule } from 'primeng/tree';
import { TimelineModule } from 'primeng/timeline';
import { FileUploadModule } from 'primeng/fileupload';
import { DataViewModule } from 'primeng/dataview';
import { OrderListModule } from 'primeng/orderlist';
import { PickListModule } from 'primeng/picklist';
import { TreeTableModule } from 'primeng/treetable';
import { PaginatorModule } from 'primeng/paginator';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { MessageService, MenuItem, TreeNode } from 'primeng/api';
import { MenuModule } from 'primeng/menu';

import { CardComponent, TableDefaultsDirective } from '../../../../shared/components';

interface DemoItem { id: number; name: string; code: string; }

@Component({
  selector: 'app-demo-data-tab',
  standalone: true,
  imports: [
    DecimalPipe, FormsModule,
    TableModule, TreeModule, TimelineModule, FileUploadModule, DataViewModule,
    OrderListModule, PickListModule, TreeTableModule, PaginatorModule,
    ButtonModule, InputTextModule, InputNumberModule, ToggleSwitchModule, MenuModule,
    CardComponent, TableDefaultsDirective,
  ],
  templateUrl: './data-tab.component.html',
})
export class DemoDataTabComponent {
  private readonly messageService = inject(MessageService);

  private readonly _statuses = [
    { status: 'pending',  statusClass: 'status-pending',  statusLabel: 'รออนุมัติ' },
    { status: 'approved', statusClass: 'status-approved', statusLabel: 'อนุมัติ' },
    { status: 'rejected', statusClass: 'status-rejected', statusLabel: 'ไม่อนุมัติ' },
    { status: 'active',   statusClass: 'status-active',   statusLabel: 'ใช้งาน' },
    { status: 'draft',    statusClass: 'status-draft',    statusLabel: 'แบบร่าง' },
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
    no: i + 1,
    docNo: `DOC-${String(i + 1).padStart(3, '0')}`,
    name,
    amount: this._amounts[i],
    ...this._statuses[i % 5],
  }));

  // Table 1 — Basic + Sort + Paginator + Search
  table1ShowPaginator = true;
  table1SearchEnabled = false;
  table1SearchQuery = '';
  table1SelectedRow?: { no: number; docNo: string; name: string };
  readonly table1RowMenuItems: MenuItem[] = [
    { label: 'ดูประวัติ', icon: 'pi pi-history', command: () => this.toast('info', 'ดูประวัติ') },
    { label: 'พิมพ์เอกสาร', icon: 'pi pi-print', command: () => this.toast('info', 'พิมพ์เอกสาร') },
    { label: 'ดาวน์โหลด', icon: 'pi pi-download', command: () => this.toast('info', 'ดาวน์โหลด') },
  ];
  get table1Data() {
    if (!this.table1SearchEnabled || !this.table1SearchQuery.trim()) return this.tableData;
    const q = this.table1SearchQuery.toLowerCase();
    return this.tableData.filter(r => r.docNo.toLowerCase().includes(q) || r.name.toLowerCase().includes(q));
  }

  // Table 2 — Checkbox + Search
  table2Selected: any[] = [];
  table2SearchQuery = '';
  get table2Data() {
    if (!this.table2SearchQuery.trim()) return this.tableData;
    const q = this.table2SearchQuery.toLowerCase();
    return this.tableData.filter(r => r.docNo.toLowerCase().includes(q) || r.name.toLowerCase().includes(q));
  }

  // Table 3 — scroll dimensions
  table3ScrollWidth = 900;
  table3ScrollHeight = 300;

  exportCsv(): void {
    const headers = ['No', 'เลขที่เอกสาร', 'ชื่อ', 'จำนวนเงิน', 'สถานะ'];
    const rows = this.tableData.map(r => [r.no, r.docNo, `"${r.name}"`, r.amount, r.statusLabel].join(','));
    const csv = '﻿' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'table-export.csv';
    a.click();
    this.toast('success', 'Export CSV แล้ว');
  }

  sourceList: DemoItem[] = [
    { id: 1, name: 'รายการ A', code: 'A001' },
    { id: 2, name: 'รายการ B', code: 'A002' },
    { id: 3, name: 'รายการ C', code: 'A003' },
    { id: 4, name: 'รายการ D', code: 'A004' },
  ];
  targetList: DemoItem[] = [];

  orderList: DemoItem[] = [
    { id: 1, name: 'ลำดับที่ 1', code: 'X1' },
    { id: 2, name: 'ลำดับที่ 2', code: 'X2' },
    { id: 3, name: 'ลำดับที่ 3', code: 'X3' },
  ];

  dataViewItems = [
    { name: 'พื้นที่ชั้น G โซน A', code: 'A01', price: 15000, status: 'active' },
    { name: 'พื้นที่ชั้น 1 โซน B', code: 'B01', price: 22000, status: 'pending' },
    { name: 'พื้นที่ชั้น 2 โซน C', code: 'C01', price: 8500,  status: 'active' },
    { name: 'พื้นที่ชั้น B1 โซน D', code: 'D01', price: 12000, status: 'inactive' },
  ];

  treeTableNodes: TreeNode[] = [
    { data: { name: 'โซน A', type: 'Zone', size: '2,400 ตร.ม.' }, expanded: true, children: [
      { data: { name: 'ร้านค้า A01', type: 'Shop', size: '50 ตร.ม.' } },
      { data: { name: 'ร้านค้า A02', type: 'Shop', size: '60 ตร.ม.' } },
      { data: { name: 'ร้านค้า A03', type: 'Shop', size: '45 ตร.ม.' } },
    ]},
    { data: { name: 'โซน B', type: 'Zone', size: '3,200 ตร.ม.' }, children: [
      { data: { name: 'ร้านค้า B01', type: 'Shop', size: '80 ตร.ม.' } },
      { data: { name: 'ร้านค้า B02', type: 'Shop', size: '70 ตร.ม.' } },
    ]},
  ];

  treeNodes: TreeNode[] = [
    { label: 'ธพส. ส่วนกลาง', icon: 'pi pi-building', expanded: true, children: [
      { label: 'ฝ่ายบริหารทรัพย์สิน', icon: 'pi pi-briefcase', expanded: true, children: [
        { label: 'แผนกจัดการพื้นที่', icon: 'pi pi-map', expanded: true, children: [
          { label: 'โซน A - ชั้น G', icon: 'pi pi-map-marker' },
          { label: 'โซน B - ชั้น 1', icon: 'pi pi-map-marker' },
          { label: 'โซน C - ชั้น 2', icon: 'pi pi-map-marker' },
        ]},
        { label: 'แผนกตรวจสอบ', icon: 'pi pi-search', children: [
          { label: 'ทีม Audit 1', icon: 'pi pi-users' },
          { label: 'ทีม Audit 2', icon: 'pi pi-users' },
        ]},
      ]},
      { label: 'ฝ่ายการเงิน', icon: 'pi pi-dollar', children: [
        { label: 'แผนกบัญชี', icon: 'pi pi-file', children: [
          { label: 'งานบัญชีทั่วไป', icon: 'pi pi-file-edit' },
          { label: 'งานบัญชีทรัพย์สิน', icon: 'pi pi-file-edit' },
        ]},
        { label: 'แผนกงบประมาณ', icon: 'pi pi-chart-bar' },
      ]},
      { label: 'ฝ่ายเทคโนโลยีสารสนเทศ', icon: 'pi pi-desktop', children: [
        { label: 'แผนก IT Support', icon: 'pi pi-wrench' },
        { label: 'แผนก System', icon: 'pi pi-server' },
      ]},
    ]},
  ];

  timelineEvents = [
    { status: 'สร้างเอกสาร', icon: 'pi pi-file',        date: '01/06/2569', color: '#003878' },
    { status: 'ส่งอนุมัติ',  icon: 'pi pi-send',         date: '02/06/2569', color: '#FAE365' },
    { status: 'อนุมัติแล้ว', icon: 'pi pi-check',        date: '03/06/2569', color: '#4ea853' },
    { status: 'จ่ายชำระ',   icon: 'pi pi-credit-card',  date: '05/06/2569', color: '#1da1f2' },
  ];

  paginatorFirst = 0;
  paginatorRows = 5;

  onPageChange(e: { first?: number; rows?: number }): void {
    this.paginatorFirst = e.first ?? 0;
    this.paginatorRows = e.rows ?? 5;
  }

  toast(severity: string, summary: string): void {
    this.messageService.add({ severity, summary, life: 2000 });
  }
}
