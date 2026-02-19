import { Injectable } from '@angular/core';

export interface CategoryColors {
  [key: string]: string;
}

export type ProjectCategory = 'development' | 'amc' | 'rnd' | 'support' | 'amc_support';

@Injectable({
  providedIn: 'root'
})
export class CategoryColorsService {

  private readonly categoryColors: CategoryColors = {
    development: 'bg-blue-200',
    amc: 'bg-yellow-300',
    rnd: 'bg-gray-600',
    support: 'bg-green-400',
    amc_support: 'bg-teal-400'
  };

  /**
   * Get all category colors
   */
  getAllColors(): CategoryColors {
    return { ...this.categoryColors };
  }

  /**
   * Get color class for a specific category
   */
  getColorClass(category: ProjectCategory | string): string {
    return this.categoryColors[category] || 'bg-gray-300';
  }

  /**
   * Get available categories
   */
  getCategories(): ProjectCategory[] {
    return Object.keys(this.categoryColors) as ProjectCategory[];
  }

  /**
   * Check if a category exists
   */
  hasCategory(category: string): boolean {
    return category in this.categoryColors;
  }

  /**
   * Add or update a category color
   */
  setColorClass(category: string, colorClass: string): void {
    this.categoryColors[category] = colorClass;
  }
}
