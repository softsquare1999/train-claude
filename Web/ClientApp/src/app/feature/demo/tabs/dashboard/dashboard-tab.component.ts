import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card/card.component';
import {
  KpiCardComponent,
  TrendChartComponent,
  DonutChartComponent,
  RevenueBarsComponent,
  TopAreasTableComponent,
  GaugeChartComponent,
  AreaChartComponent,
  BarRankChartComponent,
  SparklineStatComponent,
  StackedBarChartComponent,
  MultiLineChartComponent,
  RadarChartComponent,
  FunnelChartComponent,
  StatusTableComponent,
  PieChartComponent,
  PolarAreaChartComponent,
  GroupedBarChartComponent,
  ScatterChartComponent,
  TargetProgressComponent,
  ActivityFeedComponent,
  HeatmapComponent,
  LeaderboardComponent,
  EventListComponent,
  NotificationListComponent,
  DonutSegment,
  RevenueBar,
  TopArea,
  ChartSeries,
  FunnelStep,
  StatusRow,
  ScatterSeries,
  TargetItem,
  ActivityItem,
  LeaderItem,
  EventItem,
  NotificationItem,
} from '../../../../shared/components/dashboard';

interface SparkStat {
  label: string;
  value: string;
  unit: string;
  delta: string;
  up: boolean;
  spark: number[];
  color: string;
  fillColor: string;
}

interface KpiData {
  label: string;
  value: string;
  unit: string;
  delta: string;
  up: boolean;
  icon: string;
  iconClass: string;
  accent: string;
}

/**
 * Executive / officer dashboard — composed from separate reusable widget components
 * (KPI card, trend chart, donut chart, revenue bars, top-areas table).
 */
@Component({
  selector: 'app-demo-dashboard-tab',
  standalone: true,
  imports: [
    CommonModule, CardComponent,
    KpiCardComponent, TrendChartComponent, DonutChartComponent,
    RevenueBarsComponent, TopAreasTableComponent,
    GaugeChartComponent, AreaChartComponent, BarRankChartComponent, SparklineStatComponent,
    StackedBarChartComponent, MultiLineChartComponent, RadarChartComponent,
    FunnelChartComponent, StatusTableComponent,
    PieChartComponent, PolarAreaChartComponent, GroupedBarChartComponent, ScatterChartComponent,
    TargetProgressComponent, ActivityFeedComponent, HeatmapComponent,
    LeaderboardComponent, EventListComponent, NotificationListComponent,
  ],
  templateUrl: './dashboard-tab.component.html',
})
export class DemoDashboardTabComponent {
  kpis: KpiData[] = [
    { label: 'คำร้องที่กำลังดำเนินการ', value: '158', unit: 'รายการ', delta: '+12%', up: true,
      icon: 'pi pi-file-edit', iconClass: 'bg-primary/10 text-primary', accent: 'bg-primary' },
    { label: 'เวลาตอบกลับเฉลี่ย', value: '1.2', unit: 'ชม.', delta: '-5%', up: false,
      icon: 'pi pi-clock', iconClass: 'bg-secondary-gold/15 text-secondary', accent: 'bg-secondary-gold' },
    { label: 'อัตราการใช้พื้นที่', value: '94.8', unit: '%', delta: '+2.4%', up: true,
      icon: 'pi pi-building', iconClass: 'bg-primary/10 text-primary', accent: 'bg-primary' },
    { label: 'รายได้รวมเดือนนี้', value: '4,250,000', unit: '฿', delta: '+8%', up: true,
      icon: 'pi pi-wallet', iconClass: 'bg-secondary-gold/15 text-secondary', accent: 'bg-secondary-gold' },
  ];

  // ── Trend chart ──
  trendLabels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.'];
  trendBars = [370, 400, 455, 420, 445, 620, 505, 860, 1000, 300];
  trendLine = [82, 86, 90, 84, 88, 92, 89, 95, 97, 95];

  // ── Donut ──
  donutSegments: DonutSegment[] = [
    { label: 'การเช่าพื้นที่อาคาร Softsquare Rental', pct: 40, color: '#1F3F8F' },
    { label: 'การเช่าพื้นที่อเนกประสงค์ชั้น', pct: 20, color: '#F4C542' },
    { label: 'การเช่าพื้นที่ประชาสัมพันธ์', pct: 15, color: '#8AA0D0' },
    { label: 'การเช่าพื้นที่ถ่ายโฆษณา สารคดี และภาพยนตร์', pct: 15, color: '#D9E2F2' },
    { label: 'การจัดกิจกรรมพิเศษภายนอกอาคาร', pct: 10, color: '#4F6BB0' },
  ];

  // ── Revenue by area ──
  revenueBars: RevenueBar[] = [
    { label: 'ศูนย์อาหาร (Food Court)', amount: '1,850,000', pct: 44, color: 'bg-primary' },
    { label: 'ร้านค้าหรือบริการ (Shops or Services)', amount: '1,250,000', pct: 29, color: 'bg-secondary-gold' },
    { label: 'ร้านค้าย่อย (Retail Kiosks)', amount: '750,000', pct: 18, color: 'bg-[#8AA0D0]' },
    { label: 'พื้นที่ประชาสัมพันธ์ (Public Relations Space)', amount: '400,000', pct: 9, color: 'bg-[#D9E2F2]' },
  ];

  // ── Top areas ──
  topAreas: TopArea[] = [
    { rank: 1, name: 'อาคาร A ชั้น 1 (โซนธนาคาร)', rate: '100%', revenue: '850,000' },
    { rank: 2, name: 'อาคาร B ชั้น G (Food Court)', rate: '98%', revenue: '720,000' },
    { rank: 3, name: 'อาคาร C ชั้น 4 (Co-working)', rate: '95%', revenue: '540,000' },
    { rank: 4, name: 'ลานอเนกประสงค์ (ทิศเหนือ)', rate: '92%', revenue: '480,000' },
    { rank: 5, name: 'ห้องประชุม Grand Ballroom', rate: '88%', revenue: '425,000' },
  ];

  // ── Sparkline stat cards ──
  sparkStats: SparkStat[] = [
    { label: 'ผู้เข้าชมพื้นที่เช่า', value: '12,480', unit: 'ครั้ง', delta: '+9%', up: true,
      spark: [20, 28, 24, 33, 30, 42, 38, 50], color: '#1F3F8F', fillColor: 'rgba(31,63,143,0.10)' },
    { label: 'สัญญาที่ทำสำเร็จ', value: '86', unit: 'ฉบับ', delta: '+14%', up: true,
      spark: [8, 10, 9, 12, 14, 13, 16, 18], color: '#1F3F8F', fillColor: 'rgba(31,63,143,0.10)' },
    { label: 'คำขอที่ถูกปฏิเสธ', value: '7', unit: 'รายการ', delta: '-22%', up: false,
      spark: [12, 10, 11, 9, 8, 6, 7, 5], color: '#1F3F8F', fillColor: 'rgba(31,63,143,0.10)' },
    { label: 'รายได้สะสมไตรมาส', value: '11.2M', unit: '฿', delta: '+6%', up: true,
      spark: [3, 5, 4, 6, 7, 7, 9, 11], color: '#F4C542', fillColor: 'rgba(244,197,66,0.14)' },
  ];

  // ── Revenue trend (area chart) ──
  revenueTrendLabels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.'];
  revenueTrendValues = [2.8, 3.1, 3.0, 3.4, 3.6, 3.9, 4.0, 4.1, 4.25];

  // ── Revenue by building (horizontal bar) ──
  buildingLabels = ['อาคาร A', 'อาคาร B', 'อาคาร C', 'อาคาร D', 'ลานอเนกประสงค์'];
  buildingValues = [1850, 1250, 980, 750, 420];

  // ── Occupancy gauges ──
  gauges = [
    { title: 'อัตราการเช่ารวม', value: 94, label: 'ใช้งานอยู่', color: '#1F3F8F', caption: 'พื้นที่เช่าทั้งหมด 1,420 ตร.ม.' },
    { title: 'ความพึงพอใจผู้เช่า', value: 88, label: 'พึงพอใจ', color: '#1F3F8F', caption: 'จากแบบประเมิน 320 ราย' },
    { title: 'การชำระตรงเวลา', value: 76, label: 'ตรงเวลา', color: '#F4C542', caption: 'รอบบิลเดือนนี้' },
  ];

  // ── Stacked bar (bookings by area type per quarter) ──
  stackedLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
  stackedSeries: ChartSeries[] = [
    { label: 'ศูนย์อาหาร', data: [120, 145, 160, 150], color: '#1F3F8F' },
    { label: 'ร้านค้า/บริการ', data: [90, 100, 110, 130], color: '#F4C542' },
    { label: 'พื้นที่ประชาสัมพันธ์', data: [40, 55, 60, 65], color: '#8AA0D0' },
  ];

  // ── Multi-line (this year vs last year) ──
  compareLabels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.'];
  compareSeries: ChartSeries[] = [
    { label: 'ปี 2566', data: [2.8, 3.1, 3.0, 3.4, 3.6, 3.9, 4.0, 4.1, 4.25], color: '#1F3F8F' },
    { label: 'ปี 2565', data: [2.4, 2.5, 2.7, 2.9, 3.0, 3.2, 3.3, 3.5, 3.6], color: '#F4C542' },
  ];

  // ── Radar (service-quality scores) ──
  radarLabels = ['ความรวดเร็ว', 'ความถูกต้อง', 'การสื่อสาร', 'ความสะอาด', 'ความปลอดภัย', 'ราคา'];
  radarSeries: ChartSeries[] = [
    { label: 'คะแนนปีนี้', data: [88, 92, 80, 85, 95, 78], color: '#1F3F8F' },
    { label: 'เป้าหมาย', data: [90, 90, 90, 90, 90, 90], color: '#F4C542' },
  ];

  // ── Funnel (request → contract conversion) ──
  funnelSteps: FunnelStep[] = [
    { label: 'ผู้เข้าชมพื้นที่เช่า', value: 4200, color: '#1F3F8F' },
    { label: 'ยื่นคำขอเช่า', value: 1850, color: '#3D589E' },
    { label: 'ผ่านการตรวจสอบ', value: 980, color: '#5E76B3' },
    { label: 'อนุมัติ', value: 540, color: '#8298C9' },
    { label: 'ทำสัญญาสำเร็จ', value: 420, color: '#A9BCE0' },
  ];

  // ── Status table (recent requests) ──
  statusRows: StatusRow[] = [
    { code: 'SR-2024-001', type: 'แจ้งซ่อมบำรุง', date: '15/03/2567', statusLabel: 'รอดำเนินการ', tone: 'warning' },
    { code: 'SR-2024-002', type: 'ขอเอกสาร', date: '18/03/2567', statusLabel: 'กำลังดำเนินการ', tone: 'info' },
    { code: 'SR-2024-003', type: 'สอบถามข้อมูล', date: '22/03/2567', statusLabel: 'ดำเนินการแล้ว', tone: 'success' },
    { code: 'SR-2024-004', type: 'ร้องเรียน/แจ้งปัญหา', date: '25/03/2567', statusLabel: 'ยกเลิก', tone: 'danger' },
    { code: 'SR-2024-005', type: 'แจ้งซ่อมบำรุง', date: '28/03/2567', statusLabel: 'รอดำเนินการ', tone: 'warning' },
  ];

  // ── Pie / Polar (request channels) ──
  pieSegments: DonutSegment[] = [
    { label: 'หน้าเว็บไซต์', pct: 48, color: '#1F3F8F' },
    { label: 'เคาน์เตอร์บริการ', pct: 27, color: '#F4C542' },
    { label: 'โทรศัพท์', pct: 15, color: '#8AA0D0' },
    { label: 'อีเมล', pct: 10, color: '#D9E2F2' },
  ];

  // ── Grouped bar (compare 2 buildings per quarter) ──
  groupedLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
  groupedSeries: ChartSeries[] = [
    { label: 'อาคาร A', data: [320, 360, 410, 390], color: '#1F3F8F' },
    { label: 'อาคาร B', data: [280, 300, 340, 360], color: '#F4C542' },
  ];

  // ── Scatter (area size vs monthly rent) ──
  scatterSeries: ScatterSeries[] = [
    {
      label: 'พื้นที่เช่า', color: '#1F3F8F', points: [
        { x: 25, y: 9000 }, { x: 38, y: 14000 }, { x: 45, y: 16500 }, { x: 52, y: 19000 },
        { x: 60, y: 23000 }, { x: 72, y: 26500 }, { x: 85, y: 31000 }, { x: 95, y: 33500 },
      ],
    },
  ];

  // ── Target progress (KPI vs goal) ──
  targets: TargetItem[] = [
    { label: 'รายได้ค่าเช่า', value: 4250000, target: 5000000, unit: '฿', color: '#1F3F8F' },
    { label: 'สัญญาใหม่', value: 86, target: 100, unit: 'ฉบับ', color: '#F4C542' },
    { label: 'การเข้าใช้พื้นที่', value: 94, target: 95, unit: '%', color: '#8AA0D0' },
  ];

  // ── Activity feed ──
  activities: ActivityItem[] = [
    { icon: 'pi pi-check', dotClass: 'bg-success', title: 'อนุมัติคำขอเช่า SR-2024-001', time: '2 ชม. ที่แล้ว' },
    { icon: 'pi pi-file', dotClass: 'bg-primary', title: 'อัปโหลดเอกสารสัญญาใหม่', time: '5 ชม. ที่แล้ว' },
    { icon: 'pi pi-user', dotClass: 'bg-secondary-gold', title: 'เพิ่มผู้ใช้งาน 3 คน', time: 'เมื่อวาน' },
    { icon: 'pi pi-times', dotClass: 'bg-error', title: 'ยกเลิกการจองพื้นที่ B-201', time: '2 วันที่แล้ว' },
  ];

  // ── Heatmap (booking density, 8 weeks) ──
  heatmapWeeks: number[][] = [
    [2, 5, 8, 4, 9, 12, 3], [4, 6, 7, 10, 8, 14, 5], [1, 3, 6, 9, 11, 13, 6], [5, 7, 9, 12, 10, 15, 4],
    [3, 4, 8, 11, 13, 16, 7], [6, 8, 10, 9, 12, 14, 5], [2, 5, 7, 10, 9, 11, 3], [4, 6, 9, 13, 15, 18, 8],
  ];

  // ── Leaderboard (top officers by completed requests) ──
  leaders: LeaderItem[] = [
    { name: 'สมชาย ใจดี', value: '142', sub: 'ฝ่ายบริหารพื้นที่' },
    { name: 'สุดา รักงาน', value: '128', sub: 'ฝ่ายบริการลูกค้า' },
    { name: 'อนันต์ ทำดี', value: '115', sub: 'ฝ่ายซ่อมบำรุง' },
    { name: 'มาลี ขยัน', value: '98', sub: 'ฝ่ายเอกสาร' },
    { name: 'วิชัย ตั้งใจ', value: '87', sub: 'ฝ่ายบริการลูกค้า' },
  ];

  // ── Upcoming events ──
  events: EventItem[] = [
    { day: '02', month: 'ก.ค.', title: 'ตรวจรับพื้นที่ อาคาร A ชั้น 1', time: '10:00 น.', location: 'อาคาร A', accent: 'bg-primary' },
    { day: '05', month: 'ก.ค.', title: 'นัดหมายเซ็นสัญญาเช่า', time: '13:30 น.', location: 'ห้องประชุม 2', accent: 'bg-secondary-gold' },
    { day: '09', month: 'ก.ค.', title: 'บำรุงรักษาระบบไฟฟ้า', time: '09:00 น.', location: 'อาคาร B', accent: 'bg-primary' },
  ];

  // ── Notifications ──
  notifications: NotificationItem[] = [
    { icon: 'pi pi-check-circle', iconClass: 'bg-success/10 text-success', title: 'ชำระเงินสำเร็จ', message: 'ผู้เช่า ร้านค้า A-12 ชำระค่าเช่าเดือน มิ.ย.', time: '5 นาที' },
    { icon: 'pi pi-exclamation-triangle', iconClass: 'bg-warning/10 text-[#B36B00]', title: 'สัญญาใกล้หมดอายุ', message: 'สัญญา CT-2023-045 จะหมดอายุใน 7 วัน', time: '1 ชม.' },
    { icon: 'pi pi-info-circle', iconClass: 'bg-primary/10 text-primary', title: 'คำขอใหม่', message: 'มีคำขอเช่าพื้นที่ใหม่ 3 รายการรอตรวจสอบ', time: '3 ชม.' },
  ];
}
