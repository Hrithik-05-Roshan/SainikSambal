// Category filter buttons with aria-pressed state for the Resources Hub.

import { Brain, FileText, GraduationCap, HeartPulse, LayoutGrid } from 'lucide-react';
import type { JSX } from 'react';
import type { ResourceCategory } from '../../lib/api-types.ts';

interface ResourceFiltersProps {
  activeCategory: ResourceCategory | '';
  onSelectCategory: (category: ResourceCategory | '') => void;
}

const RESOURCE_TABS: readonly {
  value: ResourceCategory | '';
  label: string;
  Icon: typeof LayoutGrid;
}[] = [
  { value: '', label: 'All Resources', Icon: LayoutGrid },
  { value: 'healthcare', label: 'Healthcare & ECHS', Icon: HeartPulse },
  { value: 'wellbeing', label: 'Mental Well-Being & Support', Icon: Brain },
  { value: 'education', label: 'Education & Scholarships', Icon: GraduationCap },
  { value: 'documentation', label: 'Documents & Pension Guides', Icon: FileText },
];

/** Accessible category filter chip row for healthcare, education, and document guides. */
export function ResourceFilters({
  activeCategory,
  onSelectCategory,
}: ResourceFiltersProps): JSX.Element {
  return (
    <div className="chip-list" role="group" aria-label="Filter resources by category">
      {RESOURCE_TABS.map(({ value, label, Icon }) => (
        <button
          key={value || 'all'}
          type="button"
          className="chip"
          aria-pressed={activeCategory === value}
          onClick={() => {
            onSelectCategory(value);
          }}
        >
          <Icon className="icon" size={15} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
