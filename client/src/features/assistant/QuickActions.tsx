// One-tap localized quick-action prompt buttons for common welfare questions.

import { Sparkles } from 'lucide-react';
import type { JSX } from 'react';
import type { SupportedLanguage } from '../../lib/api-types.ts';
import { QUICK_PROMPTS } from './assistant-content.ts';

interface QuickActionsProps {
  language: SupportedLanguage;
  disabled: boolean;
  onSelect: (prompt: string) => void;
}

/** Renders accessible pill buttons for common family welfare topics. */
export function QuickActions({ language, disabled, onSelect }: QuickActionsProps): JSX.Element {
  const prompts = QUICK_PROMPTS[language];

  return (
    <div role="group" aria-label="Suggested welfare questions">
      <p className="field-label" style={{ marginBottom: '0.6rem' }}>
        <Sparkles className="icon" size={15} aria-hidden="true" />
        <span>Common Welfare Questions</span>
      </p>
      <div className="chip-list">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="chip"
            disabled={disabled}
            onClick={() => {
              onSelect(prompt);
            }}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
