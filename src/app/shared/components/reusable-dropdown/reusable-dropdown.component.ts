import { Component, Input, Output, EventEmitter, forwardRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ReusableDropdownConfig, DropdownOption } from './models/reusable-dropdown.model';

@Component({
  selector: 'app-reusable-dropdown',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './reusable-dropdown.component.html',
  styleUrl: './reusable-dropdown.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ReusableDropdownComponent),
      multi: true
    }
  ]
})
export class ReusableDropdownComponent<T = any> implements ControlValueAccessor, OnInit {
  @Input() config!: ReusableDropdownConfig<T>;
  @Input() selectedValue: T | null = null;

  @Output() onSelectionChange = new EventEmitter<T | null>();
  @Output() onTap = new EventEmitter<T | null>();

  dropdownOptions: DropdownOption<T>[] = [];
  internalValue: T | null = null;
  isDisabled = false;

  // ControlValueAccessor methods
  private onChange = (value: T | null) => {};
  private onTouched = () => {};

  ngOnInit(): void {
    this.buildDropdownOptions();
  }

  private buildDropdownOptions(): void {
    if (!this.config?.options) {
      this.dropdownOptions = [];
      return;
    }

    this.dropdownOptions = [];

    // Only add actual options - no default/placeholder options
    this.config.options.forEach(option => {
      let label: string;

      if (this.config.labelKey && typeof option === 'object' && option !== null) {
        label = String(option[this.config.labelKey]);
      } else if (typeof option === 'string' || typeof option === 'number') {
        label = String(option);
      } else if (typeof option === 'object' && option !== null) {
        // Try common label properties
        const commonKeys = ['label', 'name', 'title', 'text'];
        const labelKey = commonKeys.find(key => key in option);
        label = labelKey ? String((option as any)[labelKey]) : JSON.stringify(option);
      } else {
        label = String(option);
      }

      this.dropdownOptions.push({
        value: option,
        label: label
      });
    });
  }

  onDropdownChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const selectedIndex = target.selectedIndex;

    // Get the selected option directly from the list (no placeholder options)
    const selectedOption = this.dropdownOptions[selectedIndex];
    const selectedValue = selectedOption?.value || null;

    this.updateValue(selectedValue);
  }

  private updateValue(value: T | null): void {
    this.internalValue = value;
    this.selectedValue = value;

    // Emit events
    this.onSelectionChange.emit(value);
    this.onTap.emit(value);

    // Update form control
    this.onChange(value);
    this.onTouched();
  }

  handleBlur(): void {
    this.onTouched();
  }

  // ControlValueAccessor implementation
  writeValue(value: T | null): void {
    this.internalValue = value;
    this.selectedValue = value;
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  get displayClasses(): string {
    const baseClasses = [
      'px-3', 'py-3', 'border', 'border-gray-300', 'bg-white', 'text-sm',
      'focus:ring-2', 'focus:ring-purple-500', 'focus:border-purple-500',
      'cursor-pointer', 'transition', 'hover:border-gray-400'
    ];

    if (this.config?.customClasses) {
      baseClasses.push(...this.config.customClasses);
    }

    if (this.isDisabled || this.config?.disabled) {
      baseClasses.push('opacity-50', 'cursor-not-allowed');
    }

    return baseClasses.join(' ');
  }

  get isOptionSelected(): boolean {
    return this.internalValue !== null;
  }

  getSelectedIndex(): number {
    if (!this.internalValue) return 0;

    const index = this.dropdownOptions.findIndex(option => {
      if (this.config.valueKey && typeof option.value === 'object' && option.value !== null) {
        return (option.value as any)[this.config.valueKey] === (this.internalValue as any)[this.config.valueKey];
      }
      return option.value === this.internalValue;
    });

    return index >= 0 ? index : 0;
  }

  exportToCSV() {

  }
}
