export interface ReusableDropdownConfig<T = any> {
  title?: string; // Optional title, defaults to "Select"
  options: T[]; // Array of any type of objects
  valueKey?: keyof T; // Key to use as value (optional)
  labelKey?: keyof T; // Key to use as label display
  placeholder?: string; // Placeholder text
  disabled?: boolean; // Whether dropdown is disabled
  customClasses?: string[]; // Additional CSS classes
  allowClear?: boolean; // Whether to show clear option
  clearText?: string; // Text for clear option
}

export interface DropdownOption<T = any> {
  value: T | null;
  label: string;
  disabled?: boolean;
}