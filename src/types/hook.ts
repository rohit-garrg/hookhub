export type HookCategory =
  | 'security'
  | 'formatting'
  | 'notifications'
  | 'logging'
  | 'git'
  | 'validation'
  | 'utility';

export interface Hook {
  id: string;
  name: string;
  description: string;
  category: HookCategory;
  repoUrl: string;
  author?: string;
  stars?: number;
  tags?: string[];
}

export interface CategoryInfo {
  id: HookCategory | 'all';
  label: string;
  color: string;
  darkColor: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'all', label: 'All', color: '#6B7280', darkColor: '#9CA3AF' },
  { id: 'security', label: 'Security', color: '#EF4444', darkColor: '#F87171' },
  { id: 'formatting', label: 'Formatting', color: '#3B82F6', darkColor: '#60A5FA' },
  { id: 'notifications', label: 'Notifications', color: '#F59E0B', darkColor: '#FBBF24' },
  { id: 'logging', label: 'Logging', color: '#8B5CF6', darkColor: '#A78BFA' },
  { id: 'git', label: 'Git', color: '#10B981', darkColor: '#34D399' },
  { id: 'validation', label: 'Validation', color: '#EC4899', darkColor: '#F472B6' },
  { id: 'utility', label: 'Utility', color: '#6B7280', darkColor: '#9CA3AF' },
];

export const getCategoryInfo = (category: HookCategory | 'all'): CategoryInfo => {
  return CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
};
