// Interactive local-only document readiness checklist and application steps panel.

import { FileCheck2 } from 'lucide-react';
import type { JSX } from 'react';

interface DocumentChecklistProps {
  title: string;
  steps: readonly string[];
  documents: readonly string[];
  checkedDocs: ReadonlySet<string>;
  onToggleDoc: (docName: string) => void;
}

function DocumentCheckboxList({
  documents,
  checkedDocs,
  onToggleDoc,
}: {
  documents: readonly string[];
  checkedDocs: ReadonlySet<string>;
  onToggleDoc: (docName: string) => void;
}): JSX.Element {
  return (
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
  );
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
  const percent = Math.round((readyCount / Math.max(1, documents.length)) * 100);

  return (
    <section className="card" aria-labelledby="checklist-heading">
      <h2 id="checklist-heading" className="heading-with-icon">
        <FileCheck2 className="icon" size={19} aria-hidden="true" />
        <span>Document Readiness Checklist</span>
      </h2>
      <p className="field-label" style={{ marginBottom: '0.35rem' }}>
        {title}
      </p>
      <p className="muted-text" aria-live="polite" style={{ marginBottom: '0.6rem' }}>
        {readyCount} of {documents.length} documents ready (kept locally in your browser only)
      </p>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Document readiness progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${String(percent)}%` }} />
      </div>

      {documents.length > 0 && (
        <DocumentCheckboxList
          documents={documents}
          checkedDocs={checkedDocs}
          onToggleDoc={onToggleDoc}
        />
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
