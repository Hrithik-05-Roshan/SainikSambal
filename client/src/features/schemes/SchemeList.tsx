// Accessible scheme catalog list with deterministic eligibility status pills.

import { AlertCircle, Building2, CheckCircle2, ClipboardCheck, Info } from 'lucide-react';
import type { JSX } from 'react';
import { ExternalPortalLink } from '../../components/ExternalPortalLink.tsx';
import type { EligibilityResult, EligibilityStatus, WelfareScheme } from '../../lib/api-types.ts';

interface SchemeListProps {
  schemes: readonly WelfareScheme[];
  eligibilityById: ReadonlyMap<string, EligibilityResult>;
  selectedSchemeId: string | null;
  onSelectScheme: (scheme: WelfareScheme) => void;
}

const STATUS_BADGE: Record<
  EligibilityStatus,
  { label: string; className: string; Icon: typeof CheckCircle2 }
> = {
  eligible: {
    label: 'Eligible',
    className: 'status-tag status-tag--comfortable',
    Icon: CheckCircle2,
  },
  conditional: {
    label: 'Check Conditions',
    className: 'status-tag status-tag--busy',
    Icon: Info,
  },
  not_eligible: {
    label: 'Not Applicable',
    className: 'status-tag status-tag--critical',
    Icon: AlertCircle,
  },
};

function SchemeCard({
  scheme,
  assessment,
  isSelected,
  onSelect,
}: {
  scheme: WelfareScheme;
  assessment: EligibilityResult | undefined;
  isSelected: boolean;
  onSelect: (scheme: WelfareScheme) => void;
}): JSX.Element {
  const badge = assessment ? STATUS_BADGE[assessment.status] : null;
  const BadgeIcon = badge?.Icon;

  return (
    <article
      className={isSelected ? 'card card--interactive card--selected' : 'card card--interactive'}
    >
      <div className="meta-row">
        <span className="authority-pill">
          <Building2 className="icon" size={14} aria-hidden="true" />
          <span>{scheme.authority}</span>
        </span>
        {badge && BadgeIcon && (
          <span className={badge.className}>
            <BadgeIcon className="icon" size={14} aria-hidden="true" />
            <span>{badge.label}</span>
          </span>
        )}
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
      <div className="field-row field-row--start" style={{ marginTop: '1rem' }}>
        <button
          type="button"
          className={isSelected ? 'button' : 'button button--secondary'}
          aria-pressed={isSelected}
          onClick={() => {
            onSelect(scheme);
          }}
        >
          <ClipboardCheck className="icon" size={16} aria-hidden="true" />
          <span>{isSelected ? 'Checklist Active' : 'View Steps & Checklist'}</span>
        </button>
        <ExternalPortalLink url={scheme.sourceUrl} label={scheme.sourceTitle} />
      </div>
    </article>
  );
}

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
      {schemes.map((scheme) => (
        <SchemeCard
          key={scheme.id}
          scheme={scheme}
          assessment={eligibilityById.get(scheme.id)}
          isSelected={selectedSchemeId === scheme.id}
          onSelect={onSelectScheme}
        />
      ))}
    </div>
  );
}
