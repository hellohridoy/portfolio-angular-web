export const CATEGORY_COLORS = {
  development: 'bg-blue-200',
  amc: 'bg-yellow-300',
  rnd: 'bg-gray-600',
  support: 'bg-green-400',
  amc_support: 'bg-teal-400'
} as const;

export type ProjectCategory = keyof typeof CATEGORY_COLORS;

export const CATEGORY_LABELS = {
  development: 'Development',
  amc: 'AMC',
  rnd: 'R&D',
  support: 'Support',
  amc_support: 'AMC & Support'
} as const;

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category as ProjectCategory] || 'bg-gray-300';
}

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category as ProjectCategory] || category;
}

export function getAllCategories(): ProjectCategory[] {
  return Object.keys(CATEGORY_COLORS) as ProjectCategory[];
}
