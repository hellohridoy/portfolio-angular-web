export interface ButtonConfig {
  label?: string;
  textColor?: string;
  borderColor?: string;
  fontSize?:string;
  fontWeight?:string;

  icon?: string;
  iconLeft?: string;
  iconRight?: string;

  iconWidth?: number;
  iconHeight?: number;
  block?: boolean;
  widthClass?: string;
  extraClasses?: string;

  disabled?: boolean;
  type?: 'button' | 'submit';
}
