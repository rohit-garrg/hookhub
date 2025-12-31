'use client';

import { Hook } from '@/types/hook';
import Badge from '@/components/ui/Badge';

interface HookCardProps {
  hook: Hook;
}

const HookCard: React.FC<HookCardProps> = ({ hook }) => {
  if (!hook) return null;

  const handleCardClick = () => {
    window.open(hook.repoUrl, '_blank', 'noopener,noreferrer');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      className="group flex flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer dark:border-gray-700 dark:bg-gray-800"
      tabIndex={0}
      role="button"
      aria-label={`View ${hook.name} repository`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
    >
      <div className="mb-3">
        <Badge category={hook.category} />
      </div>

      <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
        {hook.name}
      </h3>

      <p className="mb-4 line-clamp-2 flex-grow text-sm text-gray-600 dark:text-gray-400">
        {hook.description}
      </p>

      {hook.author && (
        <div className="mb-3 flex items-center text-sm text-gray-500 dark:text-gray-500">
          <svg
            className="mr-1.5 h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
          <span>{hook.author}</span>
        </div>
      )}

      <div className="mt-auto flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700 dark:text-blue-400 dark:group-hover:text-blue-300">
        <span>View Repository</span>
        <svg
          className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </div>
    </article>
  );
};

export default HookCard;
