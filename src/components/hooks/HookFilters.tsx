'use client';

import { HookCategory, CATEGORIES } from '@/types/hook';
import SearchInput from '@/components/ui/SearchInput';
import CategoryPill from '@/components/ui/CategoryPill';

interface HookFiltersProps {
  searchQuery: string;
  selectedCategory: HookCategory | 'all';
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: HookCategory | 'all') => void;
  resultCount: number;
}

const HookFilters: React.FC<HookFiltersProps> = ({
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  resultCount,
}) => {
  return (
    <div className="mb-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search hooks by name or description..."
        />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {resultCount} {resultCount === 1 ? 'hook' : 'hooks'} found
        </p>
      </div>

      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 -mx-1 px-1 sm:mx-0 sm:px-0">
        {CATEGORIES.map((category) => (
          <CategoryPill
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default HookFilters;
