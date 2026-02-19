
export interface TableConfiguration {
  columns: TableColumn[];
  data: any[];

  rowClickable?: boolean;
  actions: TableAction[];
  loading?: boolean;
  emptyMessage?: string;

  isPagination?: boolean;
  pageSizeOptions?: number[];
  pageSize?: number;
  currentPage?: number;
  headerClass?: string;
  actionHeaderClass?: string;
  actionsAlign?: 'left' | 'right' | 'center';
  isExpandable?: boolean;
  expandableCondition?: (row: any) => boolean;


  selectable?: boolean;
  selectedRows?: any[];
}


export interface TableColumn {
  name: string;
  label: string;
  type?: 'text' | 'date' | 'pill' | 'currency' | 'link' | 'custom' | 'badge';
  width?: string;
  routerLink?: string;
  format?: string;
  headerClass?: string;
  cellClass?: string;
  statusClass?: (value: any, row?: any) => string;
  badgeClass?: (value: any, row?: any) => string;
}

export interface TableAction {
  name: string;
  icon?: string;
  label: string | ((row: any) => string);
  color?: string | ((row: any) => string);
  svgIcon?: string;
  type?: 'icon' | 'button';
  buttonClass?: string | ((row: any) => string);
}

