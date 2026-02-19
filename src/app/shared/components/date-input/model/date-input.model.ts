export interface DateInputIcon {
  svgPath: string;
  clickable?: boolean;
  onClick?: () => void;
}

export interface DateInputStyle {
  borderColor?: string;
  borderRadius?: string;
  textColor?: string;
  backgroundColor?: string;
  focusBorderColor?: string;
  focusRingColor?: string;
  height?: string;
  width?: string;
}

export interface DateFormatOptions {
  displayFormat?: string;
  locale?: string;
  customFormatter?: (date: string) => string;
}

export interface DateInputConfig {
  icon?: DateInputIcon;
  style?: DateInputStyle;
  format?: DateFormatOptions;
}
