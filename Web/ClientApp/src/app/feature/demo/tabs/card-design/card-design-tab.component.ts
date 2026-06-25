import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';

interface StatCard {
  label: string;
  value: string;
  icon: string;
  delta: string;
  up: boolean;
  /** Tailwind classes for the icon chip (kept in TS so JIT picks them up) */
  iconClass: string;
}

interface ListingCard {
  image: string;
  title: string;
  price: string;
  area: string;
  floor: string;
  statusLabel: string;
  statusClass: string;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

interface FeatureCard {
  icon: string;
  title: string;
  desc: string;
}

interface Activity {
  icon: string;
  dotClass: string;
  title: string;
  time: string;
}

interface TaskItem {
  label: string;
  done: boolean;
}

interface DocFile {
  name: string;
  size: string;
  icon: string;
  iconClass: string;
}

interface AlertCard {
  icon: string;
  title: string;
  message: string;
  wrapClass: string;
  iconClass: string;
}

/**
 * Card Design tab — a gallery of Tailwind-styled card patterns
 * (stats, listings, profile, pricing, alerts, media, features, hero).
 */
@Component({
  selector: 'app-demo-card-design-tab',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './card-design-tab.component.html',
})
export class DemoCardDesignTabComponent {
  stats: StatCard[] = [
    { label: 'พื้นที่ว่าง', value: '128', icon: 'pi pi-building', delta: '+12%', up: true, iconClass: 'bg-primary/10 text-primary' },
    { label: 'คำขอเช่าใหม่', value: '34', icon: 'pi pi-file-edit', delta: '+8%', up: true, iconClass: 'bg-success/10 text-success' },
    { label: 'รออนุมัติ', value: '12', icon: 'pi pi-clock', delta: '-3%', up: false, iconClass: 'bg-[#b7791f]/10 text-[#b7791f]' },
    { label: 'รายได้เดือนนี้', value: '฿2.4M', icon: 'pi pi-wallet', delta: '+18%', up: true, iconClass: 'bg-secondary-gold/10 text-secondary-gold' },
  ];

  listings: ListingCard[] = [
    {
      image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature1.jpg',
      title: 'พื้นที่ร้านค้า อาคาร A', price: '฿15,000', area: '45 ตร.ม.', floor: 'ชั้น 1',
      statusLabel: 'ว่าง', statusClass: 'bg-success text-white',
    },
    {
      image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature2.jpg',
      title: 'พื้นที่ร้านค้า อาคาร B', price: '฿22,000', area: '60 ตร.ม.', floor: 'ชั้น 2',
      statusLabel: 'ไม่ว่าง', statusClass: 'bg-error text-white',
    },
    {
      image: 'https://primefaces.org/cdn/primeng/images/demo/nature/nature3.jpg',
      title: 'พื้นที่ร้านค้า อาคาร C', price: '฿18,500', area: '38 ตร.ม.', floor: 'ชั้น 1',
      statusLabel: 'จองแล้ว', statusClass: 'bg-[#b7791f] text-white',
    },
  ];

  plans: PricingPlan[] = [
    { name: 'เริ่มต้น', price: '฿0', period: 'เดือน', cta: 'เลือกแพ็กเกจ',
      features: ['ค้นหาพื้นที่เช่า', 'แจ้งบริการพื้นฐาน', 'ผู้ใช้งาน 1 คน'] },
    { name: 'มาตรฐาน', price: '฿990', period: 'เดือน', cta: 'เลือกแพ็กเกจ', popular: true,
      features: ['ทุกอย่างในแพ็กเกจเริ่มต้น', 'จองพื้นที่ออนไลน์', 'ผู้ใช้งาน 5 คน', 'รายงานสรุป'] },
    { name: 'พรีเมียม', price: '฿2,490', period: 'เดือน', cta: 'เลือกแพ็กเกจ',
      features: ['ทุกอย่างในแพ็กเกจมาตรฐาน', 'ผู้ใช้งานไม่จำกัด', 'API เชื่อมต่อระบบ', 'ผู้ดูแลเฉพาะ'] },
  ];

  alerts: AlertCard[] = [
    { icon: 'pi pi-check-circle', title: 'บันทึกสำเร็จ', message: 'ระบบบันทึกข้อมูลคำขอเช่าเรียบร้อยแล้ว',
      wrapClass: 'border-success/30 bg-success/5 border-l-success', iconClass: 'text-success' },
    { icon: 'pi pi-times-circle', title: 'เกิดข้อผิดพลาด', message: 'ไม่สามารถส่งคำขอได้ กรุณาตรวจสอบข้อมูลอีกครั้ง',
      wrapClass: 'border-error/30 bg-error/5 border-l-error', iconClass: 'text-error' },
    { icon: 'pi pi-exclamation-triangle', title: 'โปรดตรวจสอบ', message: 'เอกสารแนบบางรายการใกล้หมดอายุ',
      wrapClass: 'border-[#b7791f]/30 bg-[#b7791f]/5 border-l-[#b7791f]', iconClass: 'text-[#b7791f]' },
    { icon: 'pi pi-info-circle', title: 'ข้อมูลใหม่', message: 'เปิดให้จองพื้นที่เช่ารอบใหม่ตั้งแต่ 1 ก.ค. 2568',
      wrapClass: 'border-primary/30 bg-primary/5 border-l-primary', iconClass: 'text-primary' },
  ];

  features: FeatureCard[] = [
    { icon: 'pi pi-shield', title: 'ปลอดภัย', desc: 'ยืนยันตัวตนและเข้ารหัสข้อมูลตามมาตรฐานราชการ' },
    { icon: 'pi pi-bolt', title: 'รวดเร็ว', desc: 'ยื่นคำขอและติดตามสถานะได้แบบเรียลไทม์' },
    { icon: 'pi pi-sync', title: 'เชื่อมต่อระบบ', desc: 'ซิงก์ข้อมูลกับระบบหลังบ้านอัตโนมัติ' },
  ];

  activities: Activity[] = [
    { icon: 'pi pi-check', dotClass: 'bg-success', title: 'อนุมัติคำขอเช่า SR-2024-001', time: '2 ชม. ที่แล้ว' },
    { icon: 'pi pi-file', dotClass: 'bg-primary', title: 'อัปโหลดเอกสารสัญญาใหม่', time: '5 ชม. ที่แล้ว' },
    { icon: 'pi pi-user', dotClass: 'bg-secondary-gold', title: 'เพิ่มผู้ใช้งาน 3 คน', time: 'เมื่อวาน' },
    { icon: 'pi pi-times', dotClass: 'bg-error', title: 'ยกเลิกการจองพื้นที่ B-201', time: '2 วันที่แล้ว' },
  ];

  tasks: TaskItem[] = [
    { label: 'ตรวจสอบเอกสารผู้เช่า', done: true },
    { label: 'นัดหมายเข้าดูพื้นที่', done: true },
    { label: 'จัดทำสัญญาเช่า', done: false },
    { label: 'รับชำระเงินมัดจำ', done: false },
  ];

  documents: DocFile[] = [
    { name: 'สัญญาเช่า-2024.pdf', size: '2.4 MB', icon: 'pi pi-file-pdf', iconClass: 'bg-error/10 text-error' },
    { name: 'แผนผังพื้นที่.png', size: '1.1 MB', icon: 'pi pi-image', iconClass: 'bg-primary/10 text-primary' },
    { name: 'รายการค่าใช้จ่าย.xlsx', size: '860 KB', icon: 'pi pi-file-excel', iconClass: 'bg-success/10 text-success' },
  ];

  get taskProgress(): number {
    if (!this.tasks.length) return 0;
    return Math.round((this.tasks.filter(t => t.done).length / this.tasks.length) * 100);
  }
}
