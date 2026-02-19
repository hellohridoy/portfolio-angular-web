export interface PageHeaderAction {
  label?: string;
  icon?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface PageHeaderConfig {
  title?: string;
  subtitle?: string;
  subTitleValue?: string;
  actions: PageHeaderAction[];
}
