/** จำนวนแถวต่อหน้าเริ่มต้น */
export const TABLE_DEFAULT_ROWS = 10;

/** ตัวเลือกจำนวนแถวต่อหน้า: 5, 10, 20, 30, 40, ... , 200 */
export const TABLE_ROWS_OPTIONS: number[] = [
  5,
  10,
  ...Array.from({ length: 19 }, (_, i) => 20 + i * 10), // 20 → 200
];

/** ข้อความรายงานหน้าปัจจุบันของ paginator (ภาษาไทย) */
export const TABLE_PAGE_REPORT = 'แสดง {first} ถึง {last} จาก {totalRecords} รายการ';
