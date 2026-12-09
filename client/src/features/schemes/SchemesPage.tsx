// Scheme Explorer & Deterministic Eligibility Guidance page.

import type { JSX } from 'react';
import { BusyIndicator, FailureNotice } from '../../components/StatusMessage.tsx';
import type { SupportedLanguage, WelfareScheme } from '../../lib/api-types.ts';
import { UI_COPY } from '../../lib/i18n.ts';
import { DocumentChecklist } from './DocumentChecklist.tsx';
import { EligibilityForm } from './EligibilityForm.tsx';
import { SchemeFilters } from './SchemeFilters.tsx';
import { SchemeList } from './SchemeList.tsx';
import { useSchemes } from './useSchemes.ts';

function resolveChecklist(
  selectedScheme: WelfareScheme | null,
  consolidatedDocuments: readonly string[],
): { title: string; steps: readonly string[]; documents: readonly string[] } {
  if (selectedScheme) {
    return {
      title: selectedScheme.title,
      steps: selectedScheme.applicationSteps,
      documents: selectedScheme.requiredDocuments,
    };
  }
  return {
    title: 'Consolidated Eligible Documents',
    steps: [],
    documents: consolidatedDocuments,
  };
}

/** Page combining scheme search, deterministic eligibility rules, and document checklists. */
export function SchemesPage({ language }: { language: SupportedLanguage }): JSX.Element {
  const copy = UI_COPY[language];
  const state = useSchemes();
  const checklist = resolveChecklist(state.selectedScheme, state.consolidatedDocuments);

  return (
    <section className="page-section" aria-labelledby="schemes-heading">
      <div className="page-header">
        <h1 id="schemes-heading">{copy.schemesTitle}</h1>
        <p className="page-intro">{copy.schemesIntro}</p>
      </div>
      {state.errorMessage && <FailureNotice message={state.errorMessage} />}
      <div className="grid-two">
        <div>
          <SchemeFilters
            searchQuery={state.searchQuery}
            category={state.category}
            beneficiary={state.beneficiary}
            onSearchChange={state.setSearchQuery}
            onCategoryChange={state.setCategory}
            onBeneficiaryChange={state.setBeneficiary}
          />
          {state.isLoading ? (
            <BusyIndicator message="Loading verified welfare schemes..." />
          ) : (
            <SchemeList
              schemes={state.schemes}
              eligibilityById={state.eligibilityById}
              selectedSchemeId={state.selectedScheme?.id ?? null}
              onSelectScheme={state.selectScheme}
            />
          )}
        </div>
        <aside className="sticky-aside" aria-label="Eligibility guidance and checklist">
          <EligibilityForm isSubmitting={state.isEvaluating} onEvaluate={state.evaluateProfile} />
          {state.isEvaluating && <BusyIndicator message="Evaluating eligibility criteria..." />}
          {checklist.documents.length > 0 && (
            <DocumentChecklist
              title={checklist.title}
              steps={checklist.steps}
              documents={checklist.documents}
              checkedDocs={state.checkedDocs}
              onToggleDoc={state.toggleDocument}
            />
          )}
        </aside>
      </div>
    </section>
  );
}
