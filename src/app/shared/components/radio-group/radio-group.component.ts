import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  ChangeDetectionStrategy,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  RadioGroupConfig,
  RadioOption,
  RadioStyle
} from '../../models/radio-group-config.model';

let _uid = 0;

@Component({
  selector: 'app-radio-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio-group.component.html',
  styleUrls: ['./radio-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupComponent),
      multi: true
    }
  ]
})
export class RadioGroupComponent<T = any>
  implements ControlValueAccessor, OnInit
{
  /** Safe default to avoid undefined access in template */
  @Input() config: RadioGroupConfig<T> = { options: [] };

  @Output() selectionChange = new EventEmitter<RadioOption<T> | null>();

  name = '';
  selectedOption: RadioOption<T> | null = null;

  // -------- Lifecycle --------
  ngOnInit(): void {
    // Start from incoming config or fallback
    const inCfg: RadioGroupConfig<T> = this.config ?? { options: [] };

    // Merge style (no defaults necessary; keep it optional)
    const mergedStyle: RadioStyle = { ...(inCfg.style ?? {}) };

    // Build final config WITHOUT duplicate keys/spreads
    this.name = inCfg.name ?? `rg-${++_uid}`;
    this.config = {
      name: this.name,
      options: Array.isArray(inCfg.options) ? inCfg.options : [],
      selected:
        inCfg.selected !== undefined ? inCfg.selected : null,
      disabled: !!inCfg.disabled,
      layout: inCfg.layout ?? 'vertical',
      style: mergedStyle
    };

    if (this.config.selected !== null && this.config.selected !== undefined) {
      this.selectByValueOrId(this.config.selected);
    }
  }

  // -------- TrackBy for *ngFor --------
  trackById(_: number, opt: RadioOption<T>): string | number {
    return opt?.id;
  }

  // -------- Inline style helpers (apply only if provided) --------
  getCardStyle(isSelected: boolean): { [k: string]: string } {
    const s = this.config.style || {};
    const style: { [k: string]: string } = {};
    if (s.borderRadius) style['borderRadius'] = s.borderRadius;
    if (s.borderSize) style['borderWidth'] = s.borderSize;
    if (isSelected && s.selectedBorderColor) {
      style['borderColor'] = s.selectedBorderColor;
    } else if (s.borderColor) {
      style['borderColor'] = s.borderColor;
    }
    if (s.padding) style['padding'] = s.padding;
    return style;
  }

  getCircleStyle(isSelected: boolean): { [k: string]: string } {
    const s = this.config.style || {};
    const style: { [k: string]: string } = {};
    if (!isSelected && s.circleBorderColor) {
      style['borderColor'] = s.circleBorderColor;
    }
    return style;
  }

  getDotStyle(isSelected: boolean): { [k: string]: string } {
    const s = this.config.style || {};
    const style: { [k: string]: string } = {};
    if (isSelected && s.selectedDotColor) {
      style['backgroundColor'] = s.selectedDotColor;
    }
    return style;
  }

  // -------- Selection logic --------
  isSelected(opt: RadioOption<T>): boolean {
    return !!this.selectedOption && this.selectedOption.id === opt.id;
  }

  onPick(opt: RadioOption<T>): void {
    if (this.config.disabled || opt.disabled) return;
    this.selectedOption = opt;
    this.onChange(opt.value ?? opt.id);
    this.onTouched();
    this.selectionChange.emit(opt);
  }

  private selectByValueOrId(val: any): void {
    const match = this.config.options.find(
      (o) => (o.value ?? o.id) === val
    );
    if (match) this.selectedOption = match;
  }

  // -------- CVA plumbing --------
  private onChange = (_: any) => {};
  private onTouched = () => {};

  writeValue(val: any): void {
    if (val === null || val === undefined) {
      this.selectedOption = null;
      return;
    }
    this.selectByValueOrId(val);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.config.disabled = isDisabled;
  }
}
