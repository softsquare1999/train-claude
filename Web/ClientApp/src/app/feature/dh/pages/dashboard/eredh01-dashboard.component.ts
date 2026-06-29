import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import {
  KpiCardComponent,
  TrendChartComponent,
  MultiLineChartComponent,
  DonutChartComponent,
  BarRankChartComponent,
  StackedBarChartComponent,
  DonutSegment,
  ChartSeries,
} from '@app/shared/components/dashboard';
import { PageHeaderComponent, SelectComponent } from '@app/shared/components';

/** Standard system palette (Navy primary / Gold secondary + status colors). */
const NAVY = '#1F3F8F';
const GOLD = '#F4C542';
const NAVY_LIGHT = '#8AA0D0';
const NEUTRAL = '#D9E2F2';
const SUCCESS = '#34A853';
const ERROR = '#EA4335';

interface DashKpi {
  label: string;
  value: string;
  unit: string;
  delta: string;
  up: boolean;
  icon: string;
  iconClass: string;
  accent: string;
}

/** Ring KPI shown in the "ตัวชี้วัดสำคัญ" widget. */
interface KpiRing {
  label: string;
  display: string;
  pct: number;
  color: string;
  delta: string;
  up: boolean;
}

/** Important-alert row. */
interface AlertItem {
  icon: string;
  title: string;
  badge: string;
  badgeClass: string;
}

interface DashboardFilterForm {
  period: string | null;
}

/**
 * EREDH01 — Dashboard (ภาพรวมข้อมูลสำคัญ).
 * Composes the shared dashboard widgets with the standardized Navy/Gold theme.
 * Data is mock for now (no backend wired yet); the header filters are UI placeholders.
 */
@Component({
  selector: 'app-eredh01-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    PageHeaderComponent,
    SelectComponent,
    KpiCardComponent,
    TrendChartComponent,
    MultiLineChartComponent,
    DonutChartComponent,
    BarRankChartComponent,
    StackedBarChartComponent,
  ],
  templateUrl: './eredh01-dashboard.component.html',
})
export class Eredh01DashboardComponent {
  private readonly fb = inject(FormBuilder);

  readonly filterForm: FormGroup = this.fb.group<DashboardFilterForm>({ period: 'all' });
  readonly dateRangeLabel = signal('01 ม.ค. 2567 - 31 ธ.ค. 2567');
  readonly periodOptions = [
    { label: 'ทั้งหมด', value: 'all' },
    { label: 'วันนี้', value: 'today' },
    { label: 'เดือนนี้', value: 'month' },
    { label: 'ไตรมาสนี้', value: 'quarter' },
    { label: 'ปีนี้', value: 'year' },
  ];

  // ── KPI summary cards ──
  readonly kpis: DashKpi[] = [
    { label: 'คำร้องที่กำลังดำเนินการ', value: '158', unit: 'รายการ', delta: '+12%', up: true,
      icon: 'pi pi-users', iconClass: 'bg-primary/10 text-primary', accent: 'bg-primary' },
    { label: 'เวลาตอบกลับเฉลี่ย', value: '1.2', unit: 'ชม.', delta: '-5%', up: false,
      icon: 'pi pi-clock', iconClass: 'bg-secondary-gold/15 text-secondary', accent: 'bg-secondary-gold' },
    { label: 'อัตราการใช้พื้นที่', value: '94.8', unit: '%', delta: '+2.4%', up: true,
      icon: 'pi pi-building', iconClass: 'bg-primary/10 text-primary', accent: 'bg-primary' },
    { label: 'รายได้รวมเดือนนี้', value: '4,250,000', unit: 'บาท', delta: '+8.6%', up: true,
      icon: 'pi pi-credit-card', iconClass: 'bg-secondary-gold/15 text-secondary', accent: 'bg-secondary-gold' },
  ];

  // ── Requests trend (bar = total, line = completed) ──
  readonly months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  readonly requestBars = [62, 72, 65, 95, 78, 98, 82, 110, 135, 72, 68, 98];
  readonly requestLine = [88, 90, 86, 92, 89, 93, 90, 95, 96, 90, 88, 94];

  // ── Revenue trend (actual vs target) ──
  readonly revenueSeries: ChartSeries[] = [
    { label: 'รายได้จริง (บาท)', data: [0.8, 1.5, 1.8, 2.4, 2.6, 3.0, 3.2, 3.6, 3.9, 4.1, 4.4, 5.0], color: NAVY },
    { label: 'เป้าหมาย (บาท)', data: [1.2, 1.8, 2.2, 2.6, 3.0, 3.4, 3.6, 4.0, 4.3, 4.6, 4.9, 5.4], color: GOLD },
  ];

  // ── Rental type breakdown ──
  readonly rentalSegments: DonutSegment[] = [
    { label: 'เช่าพื้นที่', pct: 45, color: NAVY },
    { label: 'เช่าพื้นที่ส่วนกลาง', pct: 25, color: GOLD },
    { label: 'ค่าน้ำ/ไฟ', pct: 15, color: NAVY_LIGHT },
    { label: 'รายได้อื่นๆ', pct: 15, color: NEUTRAL },
  ];

  // ── Revenue by contract type ──
  readonly contractLabels = ['สัญญาระยะยาว', 'สัญญาระยะสั้น', 'สัญญาชั่วคราว', 'สัญญาเช่าพิเศษ'];
  readonly contractValues = [2450000, 1650000, 980000, 450000];

  // ── Contract status (status colors allowed) ──
  readonly contractStatus: DonutSegment[] = [
    { label: 'ใช้งาน', pct: 88, color: SUCCESS },
    { label: 'ใกล้หมดอายุ', pct: 8, color: GOLD },
    { label: 'ยกเลิก', pct: 4, color: ERROR },
  ];

  // ── Key indicators (ring gauges) ──
  readonly kpiRings: KpiRing[] = [
    { label: 'อัตราการต่อสัญญา', display: '94%', pct: 94, color: NAVY, delta: '+5%', up: true },
    { label: 'อัตราการชำระเงินตรงเวลา', display: '89%', pct: 89, color: GOLD, delta: '+3%', up: true },
    { label: 'อัตราการใช้พื้นที่เฉลี่ย', display: '76%', pct: 76, color: NAVY, delta: '+2%', up: true },
    { label: 'ความพึงพอใจใช้บริการ', display: '4.6/5', pct: 92, color: GOLD, delta: '+0.2', up: true },
  ];

  // ── Important alerts ──
  readonly alerts: AlertItem[] = [
    { icon: 'pi pi-file', title: 'สัญญาใกล้หมดอายุ 8 รายการ', badge: 'วันนี้', badgeClass: 'bg-warning/15 text-[#B36B00]' },
    { icon: 'pi pi-dollar', title: 'ใบแจ้งหนี้ค้างชำระ 5 รายการ', badge: '3 วัน', badgeClass: 'bg-error/10 text-error' },
    { icon: 'pi pi-inbox', title: 'เอกสารรอตรวจสอบ 12 รายการ', badge: '5 วัน', badgeClass: 'bg-primary/10 text-primary' },
    { icon: 'pi pi-chart-line', title: 'คำร้องรอการดำเนินการ 7 รายการ', badge: 'ทั้งหมด', badgeClass: 'bg-surface-container-high text-on-surface-variant' },
  ];

  // ── Occupancy by zone (stacked: used / reserved / vacant) ──
  readonly zoneLabels = ['โซน A', 'โซน B', 'โซน C', 'โซน D', 'โซน E'];
  readonly zoneSeries: ChartSeries[] = [
    { label: 'ใช้', data: [55, 62, 48, 70, 58], color: NAVY },
    { label: 'จอง', data: [20, 15, 22, 12, 18], color: GOLD },
    { label: 'ว่าง', data: [25, 23, 30, 18, 24], color: NEUTRAL },
  ];

  /** conic-gradient ring fill for a KPI ring. */
  ringStyle(ring: KpiRing): string {
    return `conic-gradient(${ring.color} ${ring.pct}%, #E8EEF7 ${ring.pct}%)`;
  }

  /** Header refresh — placeholder until backend data is wired. */
  refresh(): void {
    this.filterForm.patchValue({ period: 'all' });
  }
}
