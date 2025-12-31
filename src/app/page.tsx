'use client';

import { useState, useMemo } from 'react';
import { HookCategory } from '@/types/hook';
import { getHooks, filterHooks } from '@/lib/hooks';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HookFilters from '@/components/hooks/HookFilters';
import HooksGrid from '@/components/hooks/HooksGrid';

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<HookCategory | 'all'>('all');

  const hooks = getHooks();

  const filteredHooks = useMemo(() => {
    return filterHooks(hooks, selectedCategory, searchQuery);
  }, [hooks, selectedCategory, searchQuery]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category: HookCategory | 'all') => {
    setSelectedCategory(category);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header />

      <main className="flex-grow">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Browse Hooks
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Discover and explore open-source Claude Code hooks to enhance your workflow.
            </p>
          </div>

          <HookFilters
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={handleSearchChange}
            onCategoryChange={handleCategoryChange}
            resultCount={filteredHooks.length}
          />

          <HooksGrid hooks={filteredHooks} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
