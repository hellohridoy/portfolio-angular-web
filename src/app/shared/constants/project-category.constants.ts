export const PROJECT_CATEGORY_COLORS = {
  development: 'bg-blue-200',
  amc: 'bg-yellow-300',
  rnd: 'bg-gray-600',
  support: 'bg-green-400',
  amc_support: 'bg-teal-400'
} as const;

export const PROJECT_CATEGORY_LABELS = {
  development: 'Development',
  amc: 'AMC',
  rnd: 'R&D',
  support: 'Support',
  amc_support: 'AMC & Support'
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORY_COLORS;

export function getCategoryColor(category: string): string {
  return PROJECT_CATEGORY_COLORS[category as ProjectCategory] || 'bg-gray-300';
}

export function getCategoryLabel(category: string): string {
  return PROJECT_CATEGORY_LABELS[category as ProjectCategory] || category;
}

export function getAllCategoryEntries() {
  return Object.entries(PROJECT_CATEGORY_COLORS).map(([key, color]) => ({
    key: key as ProjectCategory,
    color,
    label: PROJECT_CATEGORY_LABELS[key as ProjectCategory]
  }));
}
