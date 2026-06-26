
export interface ComboItem {
  value: unknown;
  text: string;
}

export interface PageResult<T> {
  rows: T[];
  count: number;
}

export interface DemoMasterSearchForm {
  serviceType: string | null;
  requestNo: string;
  requestDate: Date | null;
  refRequestNo: string | null;
  requestStatus: string | null;
  refNo: number | null;
  fontPreview: string;
}

export const DEMO_MASTER_FONT_PREVIEW_SAMPLE =
  'ขอความอนุเคราะห์ตรวจสอบคำขอรับบริการหรือคำร้องที่ยื่นเข้ามา พร้อมเอกสารประกอบให้ครบถ้วน ถูกต้องตามระเบียบปฏิบัติของกรมที่ดิน เพื่อให้เจ้าหน้าที่สามารถดำเนินการตรวจสอบ ประสานงาน และแจ้งผลการพิจารณาแก่ผู้ยื่นคำขอได้อย่างรวดเร็ว โปร่งใส และเป็นธรรม';

export interface DemoMasterRow {
  uuid: string;
  requestNo: string;
  serviceType: string;
  requestDate: string;
  requestStatus: string;
  statusClass: string;
  active: boolean;
  statusLabel: string;
}

export interface DemoMasterDetail {
  uuid: string;
  requestNo: string;
  titleTh: string;
  titleEn: string | null;
  serviceType: string;
  requestDate: string | null;
  refRequestNo: string | null;
  requestStatus: string;
  detail: string | null;
  refNo: number | null;
  active: boolean;
}

export interface DemoMasterSavePayload {
  uuid?: string | null;
  requestNo?: string | null;
  titleTh: string;
  titleEn: string | null;
  serviceType: string;
  requestDate: string | null;
  refRequestNo: string | null;
  requestStatus: string;
  detail: string | null;
  refNo: number | null;
  active: boolean;
  mode: 'add' | 'update';
}

/** Raw row shape returned by the list API (before UI mapping). */
export interface DemoMasterApiListRow {
  uuid: string;
  requestNo: string;
  serviceType: string;
  requestDate: string | null;
  requestStatus: string;
  active: boolean;
}

export interface DemoMasterListParams {
  page: number;
  size: number;
  sort?: string;
  serviceType?: string | null;
  requestNo?: string | null;
  requestDate?: string | null;
  refRequestNo?: string | null;
  requestStatus?: string | null;
  refNo?: number | null;
}

export const DEMO_MASTER_SERVICE_TYPES = [
  { label: 'ทั้งหมด', value: null },
  { label: 'แจ้งซ่อมบำรุง', value: 'MAINTENANCE' },
  { label: 'ขอเอกสาร', value: 'DOCUMENT' },
  { label: 'สอบถามข้อมูล', value: 'INQUIRY' },
  { label: 'ร้องเรียน/แจ้งปัญหา', value: 'COMPLAINT' },
];

export const DEMO_MASTER_STATUSES = [
  { label: 'ทั้งหมด', value: null },
  { label: 'รอดำเนินการ', value: 'PENDING' },
  { label: 'กำลังดำเนินการ', value: 'IN_PROGRESS' },
  { label: 'ดำเนินการแล้ว', value: 'COMPLETED' },
  { label: 'ยกเลิก', value: 'CANCELLED' },
];

export function serviceTypeLabel(code: string): string {
  return DEMO_MASTER_SERVICE_TYPES.find((o) => o.value === code)?.label ?? code;
}

export function statusLabel(code: string): string {
  return DEMO_MASTER_STATUSES.find((o) => o.value === code)?.label ?? code;
}

export function statusClass(code: string): string {
  switch (code) {
    case 'PENDING':
      return 'status-pending';
    case 'IN_PROGRESS':
      return 'status-waiting';
    case 'COMPLETED':
      return 'status-approved';
    case 'CANCELLED':
      return 'status-rejected';
    default:
      return 'status-pending';
  }
}

export function formatDisplayDate(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export function toApiDate(value: Date | null | undefined): string | null {
  if (!value) return null;
  const y = value.getFullYear();
  const m = String(value.getMonth() + 1).padStart(2, '0');
  const d = String(value.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseApiDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export function mapDemoMasterRow(row: DemoMasterApiListRow): DemoMasterRow {
  return {
    uuid: row.uuid,
    requestNo: row.requestNo,
    serviceType: serviceTypeLabel(row.serviceType),
    requestDate: formatDisplayDate(row.requestDate),
    requestStatus: row.requestStatus,
    statusClass: statusClass(row.requestStatus),
    active: row.active,
    statusLabel: statusLabel(row.requestStatus),
  };
}
