import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

export interface CategoryColorsConfig {
  [key: string]: string;
}

@Component({
  selector: 'app-category-colors',
  standalone: true,
  imports: [NgClass],
  template: `
    <div [class]="getColorClass() + ' w-3 h-3 rounded'"></div>
  `
})
export class CategoryColorsComponent {
  @Input() category: string = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'sm';

  private readonly categoryColors: CategoryColorsConfig = {
    development: 'bg-blue-200',
    amc: 'bg-yellow-300',
    rnd: 'bg-gray-600',
    support: 'bg-green-400',
    amc_support: 'bg-teal-400'
  };

  getColorClass(): string {
    return this.categoryColors[this.category] || 'bg-gray-300';
  }

  getSizeClass(): string {
    const sizeClasses = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5'
    };
    return sizeClasses[this.size];
  }

  static getColors(): CategoryColorsConfig {
    return {
      development: 'bg-blue-200',
      amc: 'bg-yellow-300',
      rnd: 'bg-gray-600',
      support: 'bg-green-400',
      amc_support: 'bg-teal-400'
    };
  }

  static getColorForCategory(category: string): string {
    const colors = this.getColors();
    return colors[category] || 'bg-gray-300';
  }
}
