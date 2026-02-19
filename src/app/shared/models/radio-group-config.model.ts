export interface RadioOption<T = any> {
  id: string | number;
  label: string;
  description?: string;
  value?: T;
  disabled?: boolean;
}

export interface RadioStyle {
  borderRadius?: string;
  borderSize?: string;
  borderColor?: string;
  selectedBorderColor?: string;
  hoverBg?: string;           // (optional hook; not used inline yet)
  circleBorderColor?: string;
  selectedDotColor?: string;
  padding?: string;
}

export interface RadioGroupConfig<T = any> {
  name?: string;
  options: RadioOption<T>[];
  selected?: string | number | T | null;
  disabled?: boolean;
  layout?: 'vertical' | 'horizontal';
  style?: RadioStyle;
}
