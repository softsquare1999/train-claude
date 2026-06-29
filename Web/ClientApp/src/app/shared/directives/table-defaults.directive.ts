import { Directive, OnInit, inject } from '@angular/core';
import { Table } from 'primeng/table';
import {
  TABLE_DEFAULT_ROWS,
  TABLE_PAGE_REPORT,
  TABLE_ROWS_OPTIONS,
} from '../constants/table.constants';

interface TableSortEvent {
  originalEvent?: Event;
  field?: string;
}

@Directive({
  selector: 'p-table[appTable]',
  standalone: true,
})
export class TableDefaultsDirective implements OnInit {
  private readonly table = inject(Table);

  private originalOrder: unknown[] | null = null;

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
      this.installThreeStateSort();
    } catch (error) {
      console.error('TableDefaultsDirective.ngOnInit failed', error);
    }
  }

 
  private installThreeStateSort(): void {
    const table = this.table;
    const nativeSort = table.sort.bind(table);

    table.sort = (event: TableSortEvent): void => {
      if (this.originalOrder === null && Array.isArray(table.value)) {
        this.originalOrder = [...table.value];
      }

      const isThirdClick =
        table.sortMode === 'single' &&
        !!event.field &&
        table.sortField === event.field &&
        table.sortOrder === -1;

      if (isThirdClick) {
        this.clearSort();
        return;
      }

      nativeSort(event);
    };
  }

  private clearSort(): void {
    const table = this.table;

    table.sortField = null;
    table.sortOrder = table.defaultSortOrder;
    table.multiSortMeta = null;

    if (table.resetPageOnSort) {
      table.first = 0;
      table.firstChange.emit(table.first);
    }

    table.tableService.onSort(null);
    table.onSort.emit({ field: null, order: table.defaultSortOrder });

    if (table.lazy) {
      table.onLazyLoad.emit(table.createLazyLoadMetadata());
    } else if (this.originalOrder) {
      table.value = [...this.originalOrder];
      table.tableService.onValueChange(table.value);
    }
  }
}
