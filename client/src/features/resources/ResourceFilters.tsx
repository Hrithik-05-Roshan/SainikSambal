// Category filter buttons with aria-pressed state for the Resources Hub.

import type { JSX } from 'react';
import type { ResourceCategory } from '../../lib/api-types.ts';

interface ResourceFiltersProps {
  activeCategory: ResourceCategory | '';
  onSelectCategory: (category: ResourceCategory | '') => void;
}

const RESOURCE_TABS: readonly { value: ResourceCategory | ''; label: string }[] = [
  { value: '', label: 'All Resources' },
  { value: 'healthcare', label: 'Healthcare & ECHS' },
  { value: 'wellbeing', label: 'Mental Well-Being & Support' },
  { value: 'education', label: 'Education & Scholarships' },
  { value: 'documentation', label: 'Documents & Pension Guides' },
];

/** Accessible category filter chip row for healthcare, education, and document guides. */
export function ResourceFilters({
  activeCategory,
  onSelectCategory,
}: ResourceFiltersProps): JSX.Element {
  return (
    <div className="chip-list" role="group" aria-label="Filter resources by category">
      {RESOURCE_TABS.map((tab) => (
        <button
          key={tab.value || 'all'}
          type="button"
          className="chip"
          aria-pressed={activeCategory === tab.value}
          onClick={() => {
            onSelectCategory(tab.value);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
