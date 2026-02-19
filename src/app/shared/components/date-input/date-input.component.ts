import {
  Component,
  Input,
  forwardRef,
  ViewChild,
  ElementRef,
  Output,
  EventEmitter
} from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-date-input',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './date-input.component.html',
  styleUrl: './date-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateInputComponent),
      multi: true
    }
  ]
})
export class DateInputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = 'Select';
  @Input() min?: string;
  @Input() max?: string;
  @Input() disabled = false;
  @Input() required = false;
  @Input() iconSvgPath: string = 'assets/svg/calendar.png';
  @Input() wrapperClass?: string;
  @Input() textColor: string = '#000000';
  @Input() borderRadius: number = 8;
  @Output() onTap = new EventEmitter<string | null>();
  @Output() dateFormatted = new EventEmitter<string>();

  @ViewChild('dateInput', { static: true }) dateInputRef!: ElementRef<HTMLInputElement>;

  value: string | null = null;

  private onChange: (val: string | null) => void = () => {};
  private onTouched: () => void = () => {};
  writeValue(val: string | null): void { this.value = val || null; }
  registerOnChange(fn: (val: string | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  get displayText(): string {
    if (!this.value) return this.placeholder;

    try {
      const formatted = formatDate(this.value, 'd MMM, y', 'en-US');
      this.dateFormatted.emit(formatted);
      return formatted;
    }
    catch { return this.value; }
  }

  handleInput(ev: Event) {
    this.value = (ev.target as HTMLInputElement).value || null;
    this.onChange(this.value);
    this.onTap.emit(this.value);
  }

  handleBlur() {
    this.onTouched();
  }

  openCalendar() {
    if (this.disabled) return;
    const el = this.dateInputRef?.nativeElement;
    if (el && typeof (el as any).showPicker === 'function') (el as any).showPicker();
    else el?.focus();
  }

  onWidgetClick() {
    if (this.disabled) return;
    this.openCalendar();
  }
}
