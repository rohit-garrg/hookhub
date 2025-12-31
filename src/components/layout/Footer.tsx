'use client';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleDocsClick = () => {
    window.open(
      'https://docs.anthropic.com/en/docs/claude-code/hooks',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleDocsKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDocsClick();
    }
  };

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {currentYear} HookHub. Built with Next.js
          </p>

          <button
            type="button"
            onClick={handleDocsClick}
            onKeyDown={handleDocsKeyDown}
            className="flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:text-gray-400 dark:hover:text-gray-300"
            aria-label="View Claude Code Hooks Documentation"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <span>Claude Code Docs</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
