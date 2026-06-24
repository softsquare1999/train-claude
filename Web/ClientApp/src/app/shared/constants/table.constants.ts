/** default number of rows per page */
export const TABLE_DEFAULT_ROWS = 10;

/** rows-per-page options: 5, 10, 20, 30, 40, ... , 200 */
export const TABLE_ROWS_OPTIONS: number[] = [
  5,
  10,
  ...Array.from({ length: 19 }, (_, i) => 20 + i * 10), // 20 → 200
];

/** paginator current-page report text (Thai) */
export const TABLE_PAGE_REPORT = 'แสดง {first} ถึง {last} จาก {totalRecords} รายการ';
