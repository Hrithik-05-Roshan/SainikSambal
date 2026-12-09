// Accessible keyword, category, and beneficiary filter bar for welfare schemes.

import { Search } from 'lucide-react';
import type { JSX } from 'react';
import type { BeneficiaryGroup, WelfareCategory } from '../../lib/api-types.ts';

interface SchemeFiltersProps {
  searchQuery: string;
  category: WelfareCategory | '';
  beneficiary: BeneficiaryGroup | '';
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: WelfareCategory | '') => void;
  onBeneficiaryChange: (ben: BeneficiaryGroup | '') => void;
}

const CATEGORY_OPTIONS: readonly [WelfareCategory | '', string][] = [
  ['', 'All Categories'],
  ['education', 'Education & Scholarships'],
  ['healthcare', 'Healthcare'],
  ['financial', 'Financial Support'],
  ['housing', 'Housing'],
  ['documentation', 'Documentation'],
  ['wellbeing', 'Well-Being'],
];

const BENEFICIARY_FILTER_OPTIONS: readonly [BeneficiaryGroup | '', string][] = [
  ['', 'All Families'],
  ['serving_family', 'Serving Personnel Family'],
  ['veteran_family', 'Veteran / ESM Family'],
  ['veer_nari', 'Veer Nari / Bereaved Family'],
  ['dependent_child', 'Dependent Student / Child'],
];

function FilterDropdown<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: readonly [T, string][];
  onChange: (value: T) => void;
}): JSX.Element {
  return (
    <div className="field-group" style={{ flex: '1 1 12rem', marginBottom: 0 }}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => {
          onChange(event.target.value as T);
        }}
      >
        {options.map(([optValue, optLabel]) => (
          <option key={optValue || 'all'} value={optValue}>
            {optLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Filter controls for browsing the curated welfare scheme catalog. */
export function SchemeFilters({
  searchQuery,
  category,
  beneficiary,
  onSearchChange,
  onCategoryChange,
  onBeneficiaryChange,
}: SchemeFiltersProps): JSX.Element {
  return (
    <div className="card" role="search" aria-label="Filter welfare schemes">
      <div className="field-group">
        <label className="field-label" htmlFor="scheme-search-input">
          <Search className="icon" size={15} aria-hidden="true" />
          <span>Search Schemes by Keyword</span>
        </label>
        <input
          id="scheme-search-input"
          className="text-input"
          type="search"
          maxLength={100}
          value={searchQuery}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
          placeholder="e.g. PMSS, ECHS, marriage, housing"
        />
      </div>
      <div className="field-row">
        <FilterDropdown
          id="scheme-category-select"
          label="Category"
          value={category}
          options={CATEGORY_OPTIONS}
          onChange={onCategoryChange}
        />
        <FilterDropdown
          id="scheme-beneficiary-select"
          label="Beneficiary Group"
          value={beneficiary}
          options={BENEFICIARY_FILTER_OPTIONS}
          onChange={onBeneficiaryChange}
        />
      </div>
    </div>
  );
}
