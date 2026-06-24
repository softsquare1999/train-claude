
export interface DemoMasterSearchForm {
  serviceType: string | null;
  requestNo : string;
  requestDate: Date | null;
  refRequestNo: string | null;
  requestStatus: string | null;
  refNo : number | null;
  fontPreview: string;
}

export const DEMO_MASTER_FONT_PREVIEW_SAMPLE =
  'ขอความอนุเคราะห์ตรวจสอบคำขอรับบริการหรือคำร้องที่ยื่นเข้ามา พร้อมเอกสารประกอบให้ครบถ้วน ถูกต้องตามระเบียบปฏิบัติของกรมที่ดิน เพื่อให้เจ้าหน้าที่สามารถดำเนินการตรวจสอบ ประสานงาน และแจ้งผลการพิจารณาแก่ผู้ยื่นคำขอได้อย่างรวดเร็ว โปร่งใส และเป็นธรรม';

export interface DemoMasterRow {
  requestNo: string;
  serviceType: string;
  requestDate: string;
  requestStatus: string;
  statusClass: string;
  active : boolean;
  statusLabel: string;
}

export const DEMO_MASTER_SERVICE_TYPES = [
  { label: 'ทั้งหมด', value: null },
  { label: 'แจ้งซ่อมบำรุง', value: 'MAINTENANCE' },
  { label: 'ขอเอกสาร', value: 'DOCUMENT' },
  { label: 'สอบถามข้อมูล', value: 'INQUIRY' },
  { label: 'ร้องเรียน/แจ้งปัญหา', value: 'COMPLAINT' },
];

export const DEMO_MASTER_REF_REQUESTS = [
  { label: 'ทั้งหมด', value: null },
  { label: 'SR-2024-001', value: 'SR-2024-001' },
  { label: 'SR-2024-002', value: 'SR-2024-002' },
  { label: 'SR-2024-003', value: 'SR-2024-003' },
];

export const DEMO_MASTER_STATUSES = [
  { label: 'ทั้งหมด', value: null },
  { label: 'รอดำเนินการ', value: 'PENDING' },
  { label: 'กำลังดำเนินการ', value: 'IN_PROGRESS' },
  { label: 'ดำเนินการแล้ว', value: 'COMPLETED' },
  { label: 'ยกเลิก', value: 'CANCELLED' },
];

export const DEMO_MASTER_MOCK_ROWS: DemoMasterRow[] = [
  {
    requestNo: 'SR-2024-001',
    serviceType: 'แจ้งซ่อมบำรุง',
    requestDate: '15/03/2024',
    requestStatus: 'PENDING',
    statusClass: 'status-pending',
    active: true,
    statusLabel: 'รอดำเนินการ',
  },
  {
    requestNo: 'SR-2024-002',
    serviceType: 'ขอเอกสาร',
    requestDate: '18/03/2024',
    requestStatus: 'IN_PROGRESS',
    statusClass: 'status-waiting',
    active: true,
    statusLabel: 'กำลังดำเนินการ',
  },
  {
    requestNo: 'SR-2024-003',
    serviceType: 'สอบถามข้อมูล',
    requestDate: '22/03/2024',
    requestStatus: 'COMPLETED',
    statusClass: 'status-approved',
    active: true,
    statusLabel: 'ดำเนินการแล้ว',
  },
  {
    requestNo: 'SR-2024-004',
    serviceType: 'ร้องเรียน/แจ้งปัญหา',
    requestDate: '25/03/2024',
    requestStatus: 'CANCELLED',
    statusClass: 'status-rejected',
    active: false,
    statusLabel: 'ยกเลิก',
  },
  {
    requestNo: 'SR-2024-005',
    serviceType: 'แจ้งซ่อมบำรุง',
    requestDate: '28/03/2024',
    requestStatus: 'PENDING',
    statusClass: 'status-pending',
    active: false,
    statusLabel: 'รอดำเนินการ',
  },
  {
    requestNo: 'SR-2024-006',
    serviceType: 'ขอเอกสาร',
    requestDate: '02/04/2024',
    requestStatus: 'COMPLETED',
    statusClass: 'status-approved',
    active: true,
    statusLabel: 'ดำเนินการแล้ว',
  },
];
