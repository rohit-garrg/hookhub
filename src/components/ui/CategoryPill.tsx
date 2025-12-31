'use client';

import { CategoryInfo } from '@/types/hook';

interface CategoryPillProps {
  category: CategoryInfo;
  isSelected: boolean;
  onClick: () => void;
}

const CategoryPill: React.FC<CategoryPillProps> = ({ category, isSelected, onClick }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const baseClasses =
    'inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';

  const selectedClasses = 'bg-gray-900 text-white dark:bg-white dark:text-gray-900';
  const unselectedClasses =
    'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700';

  return (
    <button
      type="button"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      aria-pressed={isSelected}
      aria-label={`Filter by ${category.label}`}
    >
      {category.label}
    </button>
  );
};

export default CategoryPill;
