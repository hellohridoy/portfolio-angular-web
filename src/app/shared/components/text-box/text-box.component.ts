import {
  Component, Input, forwardRef, ChangeDetectionStrategy, ViewEncapsulation,
  ElementRef, ViewChild, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import {BoxType, DEFAULT_TEXTBOX_CONFIG, TextBoxConfig} from "./models/text_box_config.model";

@Component({
  selector: 'app-text-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-box.component.html',
  styleUrls: ['./text-box.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TextBoxComponent),
    multi: true
  }]
})
export class TextBoxComponent implements ControlValueAccessor {

  @Input() set config(v: TextBoxConfig | undefined) {
    this._config = { ...DEFAULT_TEXTBOX_CONFIG, ...(v ?? {}) };
    this.cdr.markForCheck();
  }
  get config(): TextBoxConfig { return this._config; }
  private _config: TextBoxConfig = { ...DEFAULT_TEXTBOX_CONFIG };

  value: string | number | null = '';

  @ViewChild('ta') ta?: ElementRef<HTMLTextAreaElement>;
  private onChange: (v: any) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get _label()        { return this._config.label!; }
  get _placeholder()  { return this._config.placeholder!; }
  get _type(): BoxType{ return this._config.type ?? 'text'; }
  get _rows()         { return this._config.rows ?? 4; }
  get _autoResize()   { return !!this._config.autoResize; }
  get _required()     { return !!this._config.required; }
  get _readonly()     { return !!this._config.readonly; }
  get _name()         { return this._config.name; }
  get _autocomplete() { return this._config.autocomplete ?? 'off'; }
  get _minlength()    { return this._config.minlength; }
  get _maxlength()    { return this._config.maxlength; }
  get _min()          { return this._config.min; }
  get _max()          { return this._config.max; }
  get _step()         { return this._config.step; }


  writeValue(v: any): void {
    this.value = v ?? (this._type === 'number' ? null : '');
    this.cdr.markForCheck();
  }
  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }

  handleInput(ev: Event) {
    const el = ev.target as HTMLInputElement | HTMLTextAreaElement;
    let val: any = el.value;

    if (this._type === 'number') {
      val = val === '' ? null : Number(val);
      if (val !== null) {
        if (this._min !== undefined && val < this._min) val = this._min;
        if (this._max !== undefined && val > this._max) val = this._max;
      }
    }

    this.value = val;
    this.onChange(this.value);

    if (this._type === 'textarea' && this._autoResize && this.ta) {
      const t = this.ta.nativeElement;
      t.style.height = 'auto';
      t.style.height = t.scrollHeight + 'px';
    }
  }
  handleBlur() { this.onTouched(); }
}
