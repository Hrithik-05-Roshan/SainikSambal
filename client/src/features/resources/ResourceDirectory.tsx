// Resource directory cards displaying helplines, steps, documents, and official links.

import type { JSX } from 'react';
import { ExternalPortalLink } from '../../components/ExternalPortalLink.tsx';
import type { WelfareResource } from '../../lib/api-types.ts';

/** Renders curated healthcare, education, and documentation resource guides. */
export function ResourceDirectory({
  resources,
}: {
  resources: readonly WelfareResource[];
}): JSX.Element {
  if (resources.length === 0) {
    return (
      <div className="card">
        <p>No resources found for the selected category.</p>
      </div>
    );
  }

  return (
    <div>
      {resources.map((resource) => (
        <article key={resource.id} className="card">
          <div className="meta-row">
            <span className="status-tag status-tag--comfortable">{resource.category}</span>
            <span className="muted-text">{resource.helplineOrPortal}</span>
          </div>
          <h2>{resource.title}</h2>
          <p>{resource.summary}</p>
          <h3>Access Steps</h3>
          <ol className="plain-list">
            {resource.accessSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h3>Required Documents</h3>
          <ul className="plain-list">
            {resource.requiredDocuments.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
          <ExternalPortalLink url={resource.sourceUrl} label={resource.sourceTitle} />
        </article>
      ))}
    </div>
  );
}
