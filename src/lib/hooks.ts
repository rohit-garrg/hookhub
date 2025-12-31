import { Hook, HookCategory } from '@/types/hook';
import hooksData from '@/data/hooks.json';

export const getHooks = (): Hook[] => {
  return hooksData as Hook[];
};

export const filterHooks = (
  hooks: Hook[],
  category: HookCategory | 'all',
  searchQuery: string
): Hook[] => {
  return hooks.filter((hook) => {
    const matchesCategory = category === 'all' || hook.category === category;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      hook.name.toLowerCase().includes(query) ||
      hook.description.toLowerCase().includes(query) ||
      hook.tags?.some((tag) => tag.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });
};

export const getHooksByCategory = (category: HookCategory): Hook[] => {
  return hooksData.filter((hook) => hook.category === category) as Hook[];
};

export const searchHooks = (query: string): Hook[] => {
  const lowerQuery = query.toLowerCase();
  return hooksData.filter(
    (hook) =>
      hook.name.toLowerCase().includes(lowerQuery) ||
      hook.description.toLowerCase().includes(lowerQuery)
  ) as Hook[];
};
