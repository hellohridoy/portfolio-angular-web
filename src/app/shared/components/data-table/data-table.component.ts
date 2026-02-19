import {Component, Input, Output, EventEmitter, OnInit, SimpleChanges, OnChanges} from '@angular/core';
import {TableAction, TableColumn, TableConfiguration} from "../../models/table-config.model";
import {NgClass, NgOptimizedImage} from "@angular/common";
import {RouterLink} from "@angular/router";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-data-table',
  imports: [
    NgClass,
    RouterLink,
    FormsModule,
    NgOptimizedImage
  ],
  templateUrl: './data-table.component.html',
  standalone: true,
  styleUrl: './data-table.component.scss'
})
export class DataTableComponent implements OnInit, OnChanges {

  expandedRows: Set<any> = new Set();

  @Input() config?: TableConfiguration; // Make optional
  @Output() rowClicked = new EventEmitter<any>();
  @Output() actionClicked = new EventEmitter<{ action: string, row: any }>();
  @Output() selectionChanged = new EventEmitter<any[]>();

  selectedSet: Set<any> = new Set();
  paginatedData: any[] = [];

  // This will always be defined - use this in template
  mergedConfig!: TableConfiguration;

  private getDefaultConfig(): TableConfiguration {
    return {
      columns: [],
      data: [],
      rowClickable: false,
      actions: [],
      loading: false,
      emptyMessage: 'No data available',
      isPagination: false,
      pageSizeOptions: [5, 7, 10, 20],
      pageSize: 5,
      currentPage: 1,
      selectable: false,
      isExpandable: false,
      actionsAlign: 'right',
      actionHeaderClass: ''
    };
  }

  toggleExpand(row: any) {
    if (this.expandedRows.has(row)) {
      this.expandedRows.delete(row);
    } else {
      this.expandedRows.add(row);
    }
  }

  isExpanded(row: any): boolean {
    return this.expandedRows.has(row);
  }

  ngOnInit(): void {
    this.mergeConfigWithDefaults();
    this.updatePaginatedData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.mergeConfigWithDefaults();
      this.updatePaginatedData();
    }
  }

  private mergeConfigWithDefaults(): void {
    const defaultConfig = this.getDefaultConfig();
    const inputConfig = this.config || {} as Partial<TableConfiguration>;

    this.mergedConfig = {
      ...defaultConfig,
      ...inputConfig,
      columns: inputConfig.columns?.length ? inputConfig.columns : defaultConfig.columns,
      actions: inputConfig.actions?.length ? inputConfig.actions : defaultConfig.actions,
      actionHeaderClass: inputConfig.actionHeaderClass || defaultConfig.actionHeaderClass,
      actionsAlign: inputConfig.actionsAlign || defaultConfig.actionsAlign,
      pageSizeOptions: inputConfig.pageSizeOptions?.length ? inputConfig.pageSizeOptions : defaultConfig.pageSizeOptions,
      data: inputConfig.data || defaultConfig.data,
      selectable: inputConfig.selectable ?? defaultConfig.selectable,
      isExpandable: inputConfig.isExpandable ?? defaultConfig.isExpandable
    };
  }

  onRowClick(rowData: any) {
    if (this.mergedConfig.rowClickable) {
      this.rowClicked.emit(rowData);
    }
  }

  onActionClick(action: string, row: any, event: MouseEvent) {
    event.stopPropagation();
    this.actionClicked.emit({ action, row });
  }

  getStatusClass(value: any, col: TableColumn, row: any): string {
    if (col.statusClass) {
      return col.statusClass(value, row);
    }

    if (!value) return '';
    let status = value.toString().toLowerCase().trim();
    status = status.replace(/&/g, 'and').replace(/\s+/g, '');
    switch (status) {
      case 'development':
        return 'status-development';
      case 'amc':
      case 'solutiondevelopment':
        return 'status-amc';
      case 'randd':
        return 'status-rd';
      case 'support':
        return 'status-support';
      case 'amcandsupport':
        return 'status-amcSupport';
      case 'assigned':
        return 'status-assigned';
      case 'notassigned':
        return 'status-not-assigned';
      case 'proposaldevelopment':
        return 'status-proposaldevelopment';
      case 'high':
        return 'status-high';
      case 'medium':
        return 'status-medium';
      case 'low':
        return 'status-low';
      default:
        return '';
    }
  }

  getCellClasses(col: TableColumn) {
    const defaultCell = 'px-4 py-3 text-left';
    return col.cellClass ? `${defaultCell} ${col.cellClass}` : defaultCell;
  }

  getHeaderClass(extraClass?: string) {
    const defaultClass =
      'px-4 py-3 text-left text-xs text-[#0F172A] bg-[#F1F5F9] overflow-hidden';
    return this.mergedConfig.headerClass
      ? `${defaultClass} ${this.mergedConfig.headerClass} ${extraClass || ''}`
      : `${defaultClass} ${extraClass || ''}`;
  }

  updatePaginatedData() {
    if (!this.mergedConfig.isPagination) {
      this.paginatedData = this.mergedConfig.data;
      return;
    }

    const start = (this.mergedConfig.currentPage! - 1) * this.mergedConfig.pageSize!;
    const end = start + this.mergedConfig.pageSize!;
    this.paginatedData = this.mergedConfig.data.slice(start, end);
  }

  changePageSize(size: number) {
    this.mergedConfig.pageSize = size;
    this.mergedConfig.currentPage = 1;
    this.updatePaginatedData();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.mergedConfig.currentPage = page;
    this.updatePaginatedData();
  }

  get totalPages(): number {
    return Math.ceil(this.mergedConfig.data.length / (this.mergedConfig.pageSize || 1));
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  isSvgIcon(icon?: string): boolean {
    return !!icon && icon.endsWith('.svg');
  }

  getActionLabel(action: TableAction, row: any): string {
    return typeof action.label === 'function' ? action.label(row) : action.label;
  }

  getButtonClasses(action: TableAction, row: any): string {
    const defaultClass =
      'bg-gray-50 text-titleColor border border-borderColor hover:bg-gray-100 px-3 py-1 rounded-md text-sm font-medium';

    if (typeof action.buttonClass === 'function') {
      return action.buttonClass(row) + ' ' + defaultClass;
    }

    if (typeof action.buttonClass === 'string') {
      return action.buttonClass + ' ' + defaultClass;
    }

    return defaultClass;
  }

  getLoggedClass(logged: number, planned: number): string {
    return logged > planned ? 'text-[#E11D48]' : 'text-[#16A34A]';
  }

  getActionCellClasses(): string {
    const baseClasses = 'space-x-3 px-3 py-2 flex items-center align-middle';

    if (this.mergedConfig.actionsAlign === 'left') return baseClasses + ' justify-start text-left';
    if (this.mergedConfig.actionsAlign === 'right') return baseClasses + ' justify-end text-right';
    return baseClasses + ' justify-center text-center';
  }

  toggleSelectAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedSet = new Set(this.paginatedData);
    } else {
      this.selectedSet.clear();
    }
    this.selectionChanged.emit(Array.from(this.selectedSet));
  }

  toggleRowSelection(row: any, event: Event) {
    event.stopPropagation();
    if (this.selectedSet.has(row)) {
      this.selectedSet.delete(row);
    } else {
      this.selectedSet.add(row);
    }
    this.selectionChanged.emit(Array.from(this.selectedSet));
  }

  isRowSelected(row: any): boolean {
    return this.selectedSet.has(row);
  }

  getPageClasses(page: number): string {
    if (page === this.mergedConfig.currentPage) {
      return 'bg-[#F5EFFC] text-[#7F56D9]';
    }
    return 'text-[#717680]';
  }

  getDisplayValue(value: any, type?: string, format?: string): string {
    if (value === null || value === undefined || value === '') return '-';

    if (type === 'date') {
      const date = new Date(value);
      if (isNaN(date.getTime())) return '-';

      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}.${month}.${year}`;
    }

    return value.toString();
  }
}
