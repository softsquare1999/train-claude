import { Directive, OnInit, inject } from '@angular/core';
import { Table } from 'primeng/table';
import {
  TABLE_DEFAULT_ROWS,
  TABLE_PAGE_REPORT,
  TABLE_ROWS_OPTIONS,
} from '../constants/table.constants';

/**
 * appTable — standard defaults for p-table:
 *   rows = 10, rowsPerPageOptions, showCurrentPageReport, pageLinks = 5
 */
@Directive({
  selector: 'p-table[appTable]',
  standalone: true,
})
export class TableDefaultsDirective implements OnInit {
  private readonly table = inject(Table);

  ngOnInit(): void {
    try {
      this.table.rows = this.table.rows || TABLE_DEFAULT_ROWS;
      this.table.rowsPerPageOptions = TABLE_ROWS_OPTIONS;
      this.table.showCurrentPageReport = true;
      this.table.currentPageReportTemplate = TABLE_PAGE_REPORT;
      this.table.pageLinks = 5;
      const frameClass = 'dad-table-frame';
      this.table.styleClass = this.table.styleClass
        ? `${this.table.styleClass} ${frameClass}`.trim()
        : frameClass;
    } catch (error) {
      console.error('TableDefaultsDirective.ngOnInit failed', error);
    }
  }
}
