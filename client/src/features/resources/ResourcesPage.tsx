// Healthcare, Education & Documentation Resources Hub page.

import type { JSX } from 'react';
import { BusyIndicator, FailureNotice } from '../../components/StatusMessage.tsx';
import type { SupportedLanguage } from '../../lib/api-types.ts';
import { UI_COPY } from '../../lib/i18n.ts';
import { ResourceDirectory } from './ResourceDirectory.tsx';
import { ResourceFilters } from './ResourceFilters.tsx';
import { useResources } from './useResources.ts';

/** Directory page for ECHS healthcare, Tele-MANAS well-being, scholarships, and documents. */
export function ResourcesPage({ language }: { language: SupportedLanguage }): JSX.Element {
  const copy = UI_COPY[language];
  const { resources, activeCategory, isLoading, errorMessage, setActiveCategory } = useResources();

  return (
    <section className="page-section" aria-labelledby="resources-heading">
      <div className="page-header">
        <h1 id="resources-heading">{copy.resourcesTitle}</h1>
        <p className="page-intro">{copy.resourcesIntro}</p>
      </div>

      <ResourceFilters activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      {errorMessage && <FailureNotice message={errorMessage} />}
      {isLoading ? (
        <BusyIndicator message="Loading verified resources..." />
      ) : (
        <ResourceDirectory resources={resources} />
      )}
    </section>
  );
}
