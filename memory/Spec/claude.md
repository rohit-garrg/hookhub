# HookHub - MVP Specification

## Overview

**HookHub** is a web application for discovering and browsing open-source Claude Code hooks. The MVP focuses solely on displaying hooks in an organized, searchable grid layout.

### What are Claude Code Hooks?

Claude Code hooks are shell commands that execute at various lifecycle events:
- **PreToolUse**: Before tool execution (can block dangerous commands)
- **PostToolUse**: After successful tool completion
- **UserPromptSubmit**: When user submits a prompt
- **Stop**: When Claude finishes responding
- **Notification**: When Claude sends notifications

---

## MVP Scope

### In Scope
- Display hooks in a responsive grid layout
- Show hook details: name, category, description, repo link
- Filter hooks by category
- Search hooks by name/description
- Responsive design (mobile, tablet, desktop)
- Dark mode support

### Out of Scope (Future)
- User authentication
- Hook submissions
- Ratings/reviews
- Installation instructions
- Hook testing/preview

---

## Data Structure

### Hook Interface

```typescript
interface Hook {
  id: string;
  name: string;
  description: string;
  category: HookCategory;
  repoUrl: string;
  author?: string;
  stars?: number;
  tags?: string[];
}

type HookCategory =
  | 'security'
  | 'formatting'
  | 'notifications'
  | 'logging'
  | 'git'
  | 'validation'
  | 'utility';

interface CategoryInfo {
  id: HookCategory;
  label: string;
  icon: string;
  color: string;
}
```

---

## Architecture

### File Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page (hooks grid)
│   └── globals.css          # Global styles
├── components/
│   ├── hooks/
│   │   ├── HookCard.tsx     # Individual hook card
│   │   ├── HooksGrid.tsx    # Grid container
│   │   └── HookFilters.tsx  # Category filters + search
│   ├── ui/
│   │   ├── Badge.tsx        # Category badge
│   │   ├── SearchInput.tsx  # Search component
│   │   └── CategoryPill.tsx # Filter pill button
│   └── layout/
│       ├── Header.tsx       # Site header
│       └── Footer.tsx       # Site footer
├── data/
│   └── hooks.json           # Static hooks data (MVP)
├── lib/
│   └── hooks.ts             # Hook data utilities
└── types/
    └── hook.ts              # TypeScript interfaces
```

### Component Hierarchy

```
<Layout>
  <Header />
  <main>
    <HookFilters />      <!-- Search + category pills -->
    <HooksGrid>
      <HookCard />       <!-- Repeated for each hook -->
    </HooksGrid>
  </main>
  <Footer />
</Layout>
```

---

## UI/UX Specifications

### Header
- Logo/brand: "HookHub" with hook icon
- Tagline: "Discover Claude Code Hooks"
- GitHub link (optional)

### Filters Section
- Search input (debounced, 300ms)
- Category pills (horizontal scroll on mobile)
- "All" category selected by default
- Active state with accent color

### Hooks Grid
- Responsive grid:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3-4 columns
- Gap: 16px-24px

### Hook Card
- Card with subtle border and shadow
- Hover: slight lift effect
- Content:
  - Category badge (top-left, colored)
  - Hook name (bold, 18px)
  - Description (14px, 2-3 lines max, truncated)
  - Author (if available)
  - "View Repo" button → opens GitHub in new tab
- Accessibility:
  - tabindex="0"
  - aria-label
  - keyboard navigation (Enter to open repo)

### Color Palette (Category Colors)

| Category      | Light Mode | Dark Mode |
|---------------|------------|-----------|
| Security      | #EF4444    | #F87171   |
| Formatting    | #3B82F6    | #60A5FA   |
| Notifications | #F59E0B    | #FBBF24   |
| Logging       | #8B5CF6    | #A78BFA   |
| Git           | #10B981    | #34D399   |
| Validation    | #EC4899    | #F472B6   |
| Utility       | #6B7280    | #9CA3AF   |

### Footer
- Copyright
- "Built with Next.js"
- Link to Claude Code docs

---

## Sample Hook Data

```json
[
  {
    "id": "1",
    "name": "Dangerous Command Blocker",
    "description": "Blocks dangerous shell commands like rm -rf, git reset --hard, and prevents access to .env files",
    "category": "security",
    "repoUrl": "https://github.com/disler/claude-code-hooks-mastery",
    "author": "disler",
    "tags": ["security", "blocking", "shell"]
  },
  {
    "id": "2",
    "name": "Auto Prettier",
    "description": "Automatically formats TypeScript and JavaScript files after edits using Prettier",
    "category": "formatting",
    "repoUrl": "https://github.com/example/auto-prettier-hook",
    "author": "example",
    "tags": ["formatting", "prettier", "typescript"]
  },
  {
    "id": "3",
    "name": "Desktop Notifier",
    "description": "Sends native desktop notifications when Claude needs input or completes a task",
    "category": "notifications",
    "repoUrl": "https://github.com/example/claude-notifier",
    "author": "example",
    "tags": ["notifications", "macos", "desktop"]
  },
  {
    "id": "4",
    "name": "Command Logger",
    "description": "Logs all executed commands to a file for compliance auditing and debugging",
    "category": "logging",
    "repoUrl": "https://github.com/example/command-logger",
    "author": "example",
    "tags": ["logging", "audit", "compliance"]
  },
  {
    "id": "5",
    "name": "Commit Message Enforcer",
    "description": "Validates commit messages follow conventional commits format before allowing commits",
    "category": "git",
    "repoUrl": "https://github.com/EvanL1/claude-code-hooks",
    "author": "EvanL1",
    "tags": ["git", "commits", "validation"]
  },
  {
    "id": "6",
    "name": "TypeScript Strict Checker",
    "description": "Runs TypeScript compiler in strict mode after file changes to catch type errors early",
    "category": "validation",
    "repoUrl": "https://github.com/example/ts-strict-hook",
    "author": "example",
    "tags": ["typescript", "validation", "types"]
  }
]
```

---

## Implementation Guidelines

Follow the coding standards from `memory/Frontend/Claude.md`:

### Code Style
- Use early returns for readability
- Tailwind classes only (no CSS files)
- Descriptive naming: `handleClick`, `handleKeyDown`
- Use `const` arrow functions with types
- Implement accessibility (tabindex, aria-label, keyboard handlers)

### Component Pattern

```typescript
interface HookCardProps {
  hook: Hook;
}

const HookCard: React.FC<HookCardProps> = ({ hook }) => {
  if (!hook) return null; // early return

  const handleCardClick = () => {
    window.open(hook.repoUrl, '_blank', 'noopener,noreferrer');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleCardClick();
    }
  };

  return (
    <article
      className="rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer dark:border-gray-700"
      tabIndex={0}
      role="button"
      aria-label={`View ${hook.name} repository`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
    >
      {/* Card content */}
    </article>
  );
};

export default HookCard;
```

---

## State Management

For MVP, use React's built-in state:
- `useState` for search query and selected category
- Filter hooks on the client side
- No external state library needed

```typescript
const [searchQuery, setSearchQuery] = useState('');
const [selectedCategory, setSelectedCategory] = useState<HookCategory | 'all'>('all');

const filteredHooks = useMemo(() => {
  return hooks.filter(hook => {
    const matchesCategory = selectedCategory === 'all' || hook.category === selectedCategory;
    const matchesSearch = hook.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hook.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}, [hooks, selectedCategory, searchQuery]);
```

---

## Responsive Breakpoints

```
Mobile: default (< 640px)
Tablet: sm (640px)
Desktop: md (768px), lg (1024px)
Large: xl (1280px)
```

Grid classes:
```
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6
```

---

## Accessibility Requirements

- All interactive elements keyboard-accessible
- Focus visible states
- Semantic HTML (article, nav, main, footer)
- ARIA labels on icons and buttons
- Color contrast ratios meet WCAG AA
- Screen reader compatible

---

## Future Enhancements (Post-MVP)

1. **Hook Details Page**: Full hook information with installation guide
2. **GitHub Integration**: Fetch real-time stars, last updated
3. **User Submissions**: Form to submit new hooks
4. **Collections**: Curated hook bundles
5. **Search by Tag**: More granular filtering
6. **Copy-to-Clipboard**: Quick hook config copying

---

## Resources

- [Claude Code Hooks Documentation](https://docs.claude.com/en/docs/claude-code/hooks)
- [claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery)
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [EvanL1/claude-code-hooks](https://github.com/EvanL1/claude-code-hooks)
