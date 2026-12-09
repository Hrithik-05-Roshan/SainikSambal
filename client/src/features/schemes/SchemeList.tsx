// Accessible scheme catalog list with deterministic eligibility status pills.

import type { JSX } from 'react';
import { ExternalPortalLink } from '../../components/ExternalPortalLink.tsx';
import type { EligibilityResult, EligibilityStatus, WelfareScheme } from '../../lib/api-types.ts';

interface SchemeListProps {
  schemes: readonly WelfareScheme[];
  eligibilityById: ReadonlyMap<string, EligibilityResult>;
  selectedSchemeId: string | null;
  onSelectScheme: (scheme: WelfareScheme) => void;
}

const STATUS_BADGE: Record<EligibilityStatus, { label: string; className: string }> = {
  eligible: { label: 'Eligible', className: 'status-tag status-tag--comfortable' },
  conditional: { label: 'Check Conditions', className: 'status-tag status-tag--busy' },
  not_eligible: { label: 'Not Applicable', className: 'status-tag status-tag--critical' },
};

/** Renders filtered welfare schemes along with optional eligibility assessments. */
export function SchemeList({
  schemes,
  eligibilityById,
  selectedSchemeId,
  onSelectScheme,
}: SchemeListProps): JSX.Element {
  if (schemes.length === 0) {
    return (
      <div className="card">
        <p>No welfare schemes match your current search filters. Try clearing one filter.</p>
      </div>
    );
  }

  return (
    <div>
      {schemes.map((scheme) => {
        const assessment = eligibilityById.get(scheme.id);
        const badge = assessment ? STATUS_BADGE[assessment.status] : null;
        const isSelected = selectedSchemeId === scheme.id;

        return (
          <article key={scheme.id} className="card">
            <div className="meta-row">
              <span className="muted-text">{scheme.authority}</span>
              {badge && <span className={badge.className}>{badge.label}</span>}
            </div>
            <h2>{scheme.title}</h2>
            <p>{scheme.summary}</p>
            {assessment && (
              <ul className="plain-list">
                {assessment.reasons.slice(0, 2).map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            )}
            <div className="field-row">
              <button
                type="button"
                className={isSelected ? 'button' : 'button button--secondary'}
                aria-pressed={isSelected}
                onClick={() => {
                  onSelectScheme(scheme);
                }}
              >
                {isSelected ? 'Checklist Active' : 'View Steps & Checklist'}
              </button>
              <ExternalPortalLink url={scheme.sourceUrl} label={scheme.sourceTitle} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
