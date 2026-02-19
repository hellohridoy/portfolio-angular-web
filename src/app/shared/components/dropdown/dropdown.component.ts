import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  OnInit,
  OnDestroy,
  Renderer2,
  Inject,
  PLATFORM_ID,
  ElementRef
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {DropdownConfig, DropdownOption, DropdownStyle} from "../../models/dropdown-config.model";

@Component({
  selector: 'app-reusable-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ReusableDropdownComponent),
      multi: true
    }
  ]
})
export class ReusableDropdownComponent implements ControlValueAccessor, OnInit, OnDestroy {
  @Input() config: DropdownConfig = {};

  @Output() selectionChange = new EventEmitter<DropdownOption | DropdownOption[] | null>();

  isOpen = false;
  selectedOptions: DropdownOption[] = [];
  private clickListener?: () => void;
  private readonly isBrowser: boolean;

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.setupClickOutsideListener();
    }


    this.config = {
      label: '',
      placeholder: 'Select an option',
      options: [],
      multiple: false,
      disabled: false,
      required: false,
      downArrowIcon: 'assets/svg/down_arrow.svg',
      ...this.config
    };
  }

  ngOnDestroy() {
    this.cleanupClickOutsideListener();
  }



  private weightToNumeric(weight?: DropdownStyle['fontWeight']): number | undefined {
    if (typeof weight === 'number') return weight;
    switch (weight) {
      case 'normal': return 400;
      case 'medium': return 500;
      case 'semibold': return 600;
      case 'bold': return 700;
      default: return undefined; // undefined => no inline override
    }
  }

  get buttonStyle(): {[k: string]: string | number} {
    const s = this.config.style || {};
    const style: {[k: string]: string | number} = {};
    if (s.fieldHeight)  style['height'] = s.fieldHeight;
    if (s.borderColor)  style['borderColor'] = s.borderColor;
    if (s.borderSize)   style['borderWidth'] = s.borderSize;
    if (s.borderRadius) style['borderRadius'] = s.borderRadius;
    return style; // keep button-only styles here
  }

  get textStyle(): {[k: string]: string | number} {
    const s = this.config.style || {};
    const style: {[k: string]: string | number} = {};
    if (s.fontColor)    style['color'] = s.fontColor;
    if (s.fontSize)     style['fontSize'] = s.fontSize;
    const fw = this.weightToNumeric(s.fontWeight);
    if (fw) style['fontWeight'] = fw;
    return style;
  }



  private setupClickOutsideListener() {
    this.clickListener = this.renderer.listen('document', 'click', (event: MouseEvent) => {
      const clickedInside = this.el.nativeElement.contains(event.target);
      if (!clickedInside) {
        this.isOpen = false;
      }
    });
  }

  private cleanupClickOutsideListener() {
    if (this.clickListener) {
      this.clickListener();
    }
  }

  get displayText(): string {
    if (!this.selectedOptions || this.selectedOptions.length === 0) return '';

    if (this.config.multiple) {
      if (this.selectedOptions.length === 1) {
        return this.selectedOptions[0].label;
      }
      return `Selected ${this.selectedOptions.length}`;
    }

    return this.selectedOptions[0]?.label || '';
  }

  toggleDropdown() {
    if (!this.config.disabled) {
      this.isOpen = !this.isOpen;
    }
  }

  selectOption(option: DropdownOption) {
    if (this.config.multiple) {
      const index = this.selectedOptions.findIndex(item => item.id === option.id);
      if (index > -1) {
        this.selectedOptions.splice(index, 1);
      } else {
        this.selectedOptions.push(option);
      }
      this.onChange(this.selectedOptions);
      this.selectionChange.emit([...this.selectedOptions]);
    } else {
      this.selectedOptions = [option];
      this.isOpen = false;
      this.onChange(option);
      this.selectionChange.emit(option);
    }
    this.onTouched();
  }

  isSelected(option: DropdownOption): boolean {
    return this.selectedOptions.some(item => item.id === option.id);
  }

  private onChange = (value: any) => {};
  private onTouched = () => {};

  writeValue(value: any): void {
    if (value) {
      if (this.config.multiple && Array.isArray(value)) {
        this.selectedOptions = value;
      } else if (!this.config.multiple && !Array.isArray(value)) {
        this.selectedOptions = [value];
      }
    } else {
      this.selectedOptions = [];
    }
  }

  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.config.disabled = isDisabled; }
}
