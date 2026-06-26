import {
  ComboItem,
  DemoMasterApiListRow,
  DemoMasterDetail,
  DemoMasterListParams,
  DemoMasterSavePayload,
  PageResult,
} from './demo-master.interface';

/** In-memory store — resets on page refresh. */
const mockStore: DemoMasterDetail[] = [
  {
    uuid: 'a1000001-0000-4000-8000-000000000001',
    requestNo: 'SR-2026-001',
    titleTh: 'ขอซ่อมแซมระบบปรับอากาศ อาคาร A',
    titleEn: 'AC repair — Building A',
    serviceType: 'MAINTENANCE',
    requestDate: '2026-06-01',
    refRequestNo: null,
    requestStatus: 'PENDING',
    detail: 'เครื่องปรับอากาศชั้น 3 ไม่เย็น ต้องการให้ตรวจสอบและซ่อมแซม',
    refNo: null,
    active: true,
  },
  {
    uuid: 'a1000001-0000-4000-8000-000000000002',
    requestNo: 'SR-2026-002',
    titleTh: 'ขอสำเนาเอกสารสัญญาเช่า',
    titleEn: 'Lease contract copy request',
    serviceType: 'DOCUMENT',
    requestDate: '2026-06-05',
    refRequestNo: 'SR-2026-001',
    requestStatus: 'IN_PROGRESS',
    detail: 'ขอสำเนาสัญญาเช่าพื้นที่สำนักงาน จำนวน 2 ชุด',
    refNo: 1001,
    active: true,
  },
  {
    uuid: 'a1000001-0000-4000-8000-000000000003',
    requestNo: 'SR-2026-003',
    titleTh: 'สอบถามค่าเช่าพื้นที่ใหม่',
    titleEn: 'Inquiry on new rental rate',
    serviceType: 'INQUIRY',
    requestDate: '2026-06-10',
    refRequestNo: null,
    requestStatus: 'COMPLETED',
    detail: 'ต้องการทราบอัตราค่าเช่าพื้นที่ชั้น 2 อาคาร B',
    refNo: null,
    active: true,
  },
  {
    uuid: 'a1000001-0000-4000-8000-000000000004',
    requestNo: 'SR-2026-004',
    titleTh: 'แจ้งปัญหาน้ำรั่วบริเวณลานจอดรถ',
    titleEn: 'Parking lot water leak',
    serviceType: 'COMPLAINT',
    requestDate: '2026-06-15',
    refRequestNo: null,
    requestStatus: 'PENDING',
    detail: 'พบน้ำรั่วจากท่อใต้ดินบริเวณลานจอดรถชั้น B1',
    refNo: null,
    active: false,
  },
  {
    uuid: 'a1000001-0000-4000-8000-000000000005',
    requestNo: 'SR-2026-005',
    titleTh: 'ขอติดตั้งกล้องวงจรปิดเพิ่มเติม',
    titleEn: 'Additional CCTV installation',
    serviceType: 'MAINTENANCE',
    requestDate: '2026-06-20',
    refRequestNo: 'SR-2026-003',
    requestStatus: 'IN_PROGRESS',
    detail: 'ต้องการติดตั้งกล้อง CCTV จุดทางเข้า-ออกอาคาร C จำนวน 4 จุด',
    refNo: 2005,
    active: true,
  },
  {
    uuid: 'a1000001-0000-4000-8000-000000000006',
    requestNo: 'SR-2026-006',
    titleTh: 'ขอยกเลิกคำขอเดิม',
    titleEn: 'Cancel previous request',
    serviceType: 'DOCUMENT',
    requestDate: '2026-06-22',
    refRequestNo: 'SR-2026-002',
    requestStatus: 'CANCELLED',
    detail: 'ขอยกเลิกคำขอสำเนาเอกสาร เนื่องจากได้รับเอกสารแล้ว',
    refNo: null,
    active: false,
  },
];

function toListRow(d: DemoMasterDetail): DemoMasterApiListRow {
  return {
    uuid: d.uuid,
    requestNo: d.requestNo,
    serviceType: d.serviceType,
    requestDate: d.requestDate,
    requestStatus: d.requestStatus,
    active: d.active,
  };
}

export function mockComboboxRequestNo(): ComboItem[] {
  return mockStore.filter((d) => d.active).map((d) => ({
    value: d.requestNo,
    text: `${d.requestNo} : ${d.titleTh}`,
  }));
}

export function mockList(params: DemoMasterListParams): PageResult<DemoMasterApiListRow> {
  let rows = mockStore.map(toListRow);

  if (params.serviceType) {
    rows = rows.filter((r) => r.serviceType === params.serviceType);
  }
  if (params.requestNo) {
    const q = params.requestNo.toLowerCase();
    rows = rows.filter((r) => r.requestNo.toLowerCase().includes(q));
  }
  if (params.requestDate) {
    rows = rows.filter((r) => r.requestDate === params.requestDate);
  }
  if (params.refRequestNo) {
    const ref = params.refRequestNo;
    rows = rows.filter((r) => {
      const detail = mockStore.find((d) => d.uuid === r.uuid);
      return detail?.refRequestNo === ref;
    });
  }
  if (params.requestStatus) {
    rows = rows.filter((r) => r.requestStatus === params.requestStatus);
  }
  if (params.refNo !== null && params.refNo !== undefined) {
    rows = rows.filter((r) => {
      const detail = mockStore.find((d) => d.uuid === r.uuid);
      return detail?.refNo === params.refNo;
    });
  }

  if (params.sort) {
    const [field, dir] = params.sort.split(' ');
    const asc = dir !== 'desc';
    rows.sort((a, b) => {
      const av = String((a as unknown as Record<string, unknown>)[field] ?? '');
      const bv = String((b as unknown as Record<string, unknown>)[field] ?? '');
      return asc ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }

  const start = params.page * params.size;
  const paged = rows.slice(start, start + params.size);

  return { rows: paged, count: rows.length };
}

export function mockGetByUuid(uuid: string): DemoMasterDetail | undefined {
  return mockStore.find((d) => d.uuid === uuid);
}

export function mockSave(payload: DemoMasterSavePayload): string {
  if (payload.mode === 'update' && payload.uuid) {
    const idx = mockStore.findIndex((d) => d.uuid === payload.uuid);
    if (idx >= 0) {
      const existing = mockStore[idx];
      mockStore[idx] = {
        ...existing,
        titleTh: payload.titleTh,
        titleEn: payload.titleEn,
        serviceType: payload.serviceType,
        requestDate: payload.requestDate,
        refRequestNo: payload.refRequestNo,
        requestStatus: payload.requestStatus,
        detail: payload.detail,
        refNo: payload.refNo,
        active: payload.active,
      };
      return existing.uuid;
    }
  }

  const uuid = crypto.randomUUID();
  const year = new Date().getFullYear();
  const seq = mockStore.length + 1;
  mockStore.push({
    uuid,
    requestNo: `SR-${year}-${String(seq).padStart(3, '0')}`,
    titleTh: payload.titleTh,
    titleEn: payload.titleEn,
    serviceType: payload.serviceType,
    requestDate: payload.requestDate,
    refRequestNo: payload.refRequestNo,
    requestStatus: payload.requestStatus,
    detail: payload.detail,
    refNo: payload.refNo,
    active: payload.active,
  });
  return uuid;
}

export function mockDelete(uuid: string): void {
  const idx = mockStore.findIndex((d) => d.uuid === uuid);
  if (idx >= 0) mockStore.splice(idx, 1);
}
