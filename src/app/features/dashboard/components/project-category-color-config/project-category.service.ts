import { Injectable } from '@angular/core';

export type ProjectCategory = 'development' | 'amc' | 'rnd' | 'support' | 'amc_support';

@Injectable({
  providedIn: 'root'
})
export class ProjectCategoryService {

  private readonly categoryConfig = {
    development: {
      color: 'bg-blue-200',
      label: 'Development'
    },
    amc: {
      color: 'bg-yellow-300',
      label: 'AMC'
    },
    rnd: {
      color: 'bg-gray-600',
      label: 'R&D'
    },
    support: {
      color: 'bg-green-400',
      label: 'Support'
    },
    amc_support: {
      color: 'bg-teal-400',
      label: 'AMC & Support'
    }
  } as const;

  getCategoryColor(category: string): string {
    return this.categoryConfig[category as ProjectCategory]?.color || 'bg-gray-300';
  }

  getCategoryLabel(category: string): string {
    return this.categoryConfig[category as ProjectCategory]?.label || category;
  }

  getAllCategories(): Array<{ key: ProjectCategory; color: string; label: string }> {
    return Object.entries(this.categoryConfig).map(([key, config]) => ({
      key: key as ProjectCategory,
      color: config.color,
      label: config.label
    }));
  }

  getCategoryKeys(): ProjectCategory[] {
    return Object.keys(this.categoryConfig) as ProjectCategory[];
  }
}
