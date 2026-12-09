// Non-identifying beneficiary group selector for contextual welfare answers.

import type { JSX } from 'react';
import type { BeneficiaryGroup } from '../../lib/api-types.ts';
import { BENEFICIARY_OPTIONS } from './assistant-content.ts';

interface BeneficiarySelectorProps {
  id: string;
  value: BeneficiaryGroup | 'all';
  onChange: (value: BeneficiaryGroup | 'all') => void;
}

/** Native select for optional non-identifying military-family beneficiary context. */
export function BeneficiarySelector({
  id,
  value,
  onChange,
}: BeneficiarySelectorProps): JSX.Element {
  return (
    <div className="field-group" style={{ marginBottom: 0 }}>
      <label className="field-label" htmlFor={id}>
        Family Category (Optional)
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => {
          onChange(event.target.value as BeneficiaryGroup | 'all');
        }}
      >
        {BENEFICIARY_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
