export interface DropdownOption {
  id: string | number;
  label: string;
  value?: any;
  disabled?: boolean;
}


export interface DropdownStyle {
  fieldHeight?: string;
  borderColor?: string;
  borderSize?: string;
  fontColor?: string;
  fontSize?: string;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | number | string;
  borderRadius?: string;
}


export interface DropdownConfig {
  id?: string;
  label?: string;
  placeholder?: string;
  options?: DropdownOption[];
  multiple?: boolean;
  disabled?: boolean;
  required?: boolean;
  downArrowIcon?: string;

  /** Optional style overrides (non-breaking) */
  style?: DropdownStyle;
}



