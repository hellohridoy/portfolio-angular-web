import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgClass} from "@angular/common";
import {ButtonConfig} from "./models/button.models";

@Component({
  selector: 'app-primary-button',
  imports: [
    NgClass

  ],
  templateUrl: './primary-button.component.html',
  standalone: true,
  styleUrl: './primary-button.component.scss'
})
export class PrimaryButtonComponent {
  @Input() config: ButtonConfig = { fontSize: '14px',
    fontWeight: '700', type: 'button' };

  @Output() onClick = new EventEmitter<void>();


  get buttonStyles() {
    return {
      'font-size': this.config.fontSize,
      'font-weight': this.config.fontWeight
    };
  }

  get leftIcon(): string | undefined {
    return this.config.iconLeft || this.config.icon;
  }

  get iconW(): number { return this.config.iconWidth  ?? 16; }
  get iconH(): number { return this.config.iconHeight ?? 16; }

}
