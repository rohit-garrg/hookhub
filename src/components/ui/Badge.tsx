'use client';

import { HookCategory, getCategoryInfo } from '@/types/hook';

interface BadgeProps {
  category: HookCategory;
}

const Badge: React.FC<BadgeProps> = ({ category }) => {
  const categoryInfo = getCategoryInfo(category);

  const colorClasses: Record<HookCategory, string> = {
    security: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    formatting: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    notifications: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    logging: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    git: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    validation: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    utility: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses[category]}`}
      aria-label={`Category: ${categoryInfo.label}`}
    >
      {categoryInfo.label}
    </span>
  );
};

export default Badge;
