// Accessible native language selector supporting all 5 Sainik Sambal locales.

import { Languages } from 'lucide-react';
import type { JSX } from 'react';
import type { SupportedLanguage } from '../../lib/api-types.ts';
import { LANGUAGE_OPTIONS } from './assistant-content.ts';

interface LanguageSelectorProps {
  id: string;
  label: string;
  value: SupportedLanguage;
  onChange: (language: SupportedLanguage) => void;
}

/** Native select control for choosing the active UI and AI response language. */
export function LanguageSelector({
  id,
  label,
  value,
  onChange,
}: LanguageSelectorProps): JSX.Element {
  return (
    <div className="field-group" style={{ marginBottom: 0 }}>
      <label className="field-label" htmlFor={id}>
        <Languages className="icon" size={15} aria-hidden="true" />
        <span>{label}</span>
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => {
          onChange(event.target.value as SupportedLanguage);
        }}
      >
        {LANGUAGE_OPTIONS.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
