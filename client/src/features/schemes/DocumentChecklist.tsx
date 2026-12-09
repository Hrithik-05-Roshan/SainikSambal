// Interactive local-only document readiness checklist and application steps panel.

import type { JSX } from 'react';

interface DocumentChecklistProps {
  title: string;
  steps: readonly string[];
  documents: readonly string[];
  checkedDocs: ReadonlySet<string>;
  onToggleDoc: (docName: string) => void;
}

/** Displays ordered application steps and interactive local document checkboxes. */
export function DocumentChecklist({
  title,
  steps,
  documents,
  checkedDocs,
  onToggleDoc,
}: DocumentChecklistProps): JSX.Element {
  const readyCount = documents.filter((doc) => checkedDocs.has(doc)).length;

  return (
    <section className="card" aria-labelledby="checklist-heading">
      <h2 id="checklist-heading">Document Readiness Checklist</h2>
      <p className="field-label">{title}</p>
      <p className="muted-text" aria-live="polite">
        {readyCount} of {documents.length} documents ready (kept locally in your browser only)
      </p>

      {documents.length > 0 && (
        <div>
          <h3>Required Documents</h3>
          {documents.map((doc, index) => {
            const inputId = `doc-check-${String(index)}`;
            return (
              <div key={doc} className="checkbox-row">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checkedDocs.has(doc)}
                  onChange={() => {
                    onToggleDoc(doc);
                  }}
                />
                <label htmlFor={inputId}>{doc}</label>
              </div>
            );
          })}
        </div>
      )}

      {steps.length > 0 && (
        <div>
          <h3>Application Steps</h3>
          <ol className="plain-list">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
