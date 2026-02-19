export type BoxType = 'text' | 'email' | 'number' | 'password' | 'textarea';

export interface TextBoxConfig {
  label?: string;
  placeholder?: string;
  type?: BoxType;
  rows?: number;
  autoResize?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  name?: string;
  autocomplete?: string;
  minlength?: number;
  maxlength?: number;
  min?: number;
  max?: number;
  step?: number;
}

export const DEFAULT_TEXTBOX_CONFIG: TextBoxConfig = {
  label: '',
  placeholder: '',
  type: 'text',
  rows: 4,
  autoResize: false,
  disabled: false,
  readonly: false,
  autocomplete: 'off'
};
