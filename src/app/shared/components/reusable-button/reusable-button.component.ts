import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ReusableButtonConfig } from './models/reusable-button.model';

@Component({
  selector: 'app-reusable-button',
  imports: [
    CommonModule
  ],
  templateUrl: './reusable-button.component.html',
  standalone: true,
  styleUrl: './reusable-button.component.scss'
})
export class ReusableButtonComponent {
  @Input() config: ReusableButtonConfig = {};

  @Output() onTap = new EventEmitter<void>();

  get buttonClasses(): string[] {
    const classes = [
      'flex',
      'items-center',
      'gap-2',
      'text-sm',
      'font-bold',
      'rounded-full',
      'px-6',
      'py-2',
      'transition',
      'focus:outline-none',
      'focus-visible:ring-2',
      'focus-visible:ring-offset-2'
    ];

    // Text color
    if (this.config.textColor) {
      classes.push(this.config.textColor);
    } else {
      classes.push('text-primary-borderColor');
    }

    // Border
    if (this.config.borderColor) {
      classes.push('border', this.config.borderColor);
    } else {
      classes.push('border', 'border-primary-borderColor');
    }

    // Background color
    if (this.config.backgroundColor) {
      classes.push(this.config.backgroundColor);
    }

    // Hover effects
    if (this.config.hoverEffect) {
      classes.push(this.config.hoverEffect);
    } else {
      classes.push('hover:bg-primary-light/10');
    }

    // Disabled state
    if (this.config.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed');
    } else {
      classes.push('cursor-pointer');
    }

    // Custom classes
    if (this.config.customClasses) {
      classes.push(...this.config.customClasses);
    }

    return classes;
  }

  get buttonStyles() {
    const styles: any = {};

    if (this.config.fontSize) {
      styles['font-size'] = this.config.fontSize;
    }

    if (this.config.fontWeight) {
      styles['font-weight'] = this.config.fontWeight;
    }

    if (this.config.width) {
      styles['width'] = this.config.width;
    }

    if (this.config.height) {
      styles['height'] = this.config.height;
    }

    // Custom CSS colors
    if (this.config.customTextColor) {
      styles['color'] = this.config.customTextColor;
    }

    if (this.config.customBorderColor) {
      styles['border-color'] = this.config.customBorderColor;
    }

    if (this.config.customBackgroundColor) {
      styles['background-color'] = this.config.customBackgroundColor;
    }

    return styles;
  }

  onButtonClick(): void {
    if (!this.config.disabled) {
      this.onTap.emit();
    }
  }
}
