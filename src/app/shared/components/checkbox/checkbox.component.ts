import { Component, Input, forwardRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let uid = 0;

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CheckboxComponent),
    multi: true
  }]
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() disabled = false;
  @Input() indeterminate = false;
  @Input() variant: 'all' | 'region' = 'region';

  inputId = `chk_${++uid}`;
  value = false;

  private onChange: (v: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(v: boolean): void { this.value = v; }
  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  @Input() set checked(value: boolean) { // Add this input setter
    this.value = value;
  }


  ngAfterViewInit() {
    if (this.indeterminate) {
      const inputElement = document.getElementById(this.inputId) as HTMLInputElement;
      if (inputElement) {
        inputElement.indeterminate = true;
      }
    }
  }


  toggle(e: Event) {
    const inputElement = e.target as HTMLInputElement;
    if (this.indeterminate) {
      inputElement.indeterminate = false;
      this.indeterminate = false;
    }

    const checked = inputElement.checked;
    this.value = checked;
    this.onChange(checked);
    this.onTouched();
  }
}
