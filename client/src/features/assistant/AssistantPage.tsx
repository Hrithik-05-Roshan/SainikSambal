// AI Welfare Guide page combining family context, localized quick prompts, and citations.

import { BookOpenCheck, Send } from 'lucide-react';
import { useState, type JSX, type SyntheticEvent } from 'react';
import { ExternalPortalLink } from '../../components/ExternalPortalLink.tsx';
import { BusyIndicator, FailureNotice } from '../../components/StatusMessage.tsx';
import type { SupportedLanguage, WelfareScheme } from '../../lib/api-types.ts';
import { UI_COPY } from '../../lib/i18n.ts';
import { BeneficiarySelector } from './BeneficiarySelector.tsx';
import { ChatMessageList } from './ChatMessageList.tsx';
import { LanguageSelector } from './LanguageSelector.tsx';
import { QuickActions } from './QuickActions.tsx';
import { useAssistant } from './useAssistant.ts';

interface AssistantPageProps {
  language: SupportedLanguage;
  onLanguageChange: (language: SupportedLanguage) => void;
}

function FallbackSchemePanel({
  schemes,
}: {
  schemes: readonly WelfareScheme[];
}): JSX.Element | null {
  if (schemes.length === 0) {
    return null;
  }
  return (
    <section className="card" aria-labelledby="fallback-schemes-heading">
      <h2 id="fallback-schemes-heading" className="heading-with-icon">
        <BookOpenCheck className="icon" size={20} aria-hidden="true" />
        <span>Verified Matching Schemes (Offline Directory)</span>
      </h2>
      <ul className="plain-list">
        {schemes.map((scheme) => (
          <li key={scheme.id}>
            <ExternalPortalLink url={scheme.sourceUrl} label={scheme.title} /> — {scheme.authority}
          </li>
        ))}
      </ul>
    </section>
  );
}

function QuestionForm({
  question,
  isLoading,
  hasError,
  onChange,
  onSubmit,
}: {
  question: string;
  isLoading: boolean;
  hasError: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
}): JSX.Element {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field-group">
        <div className="field-label-row">
          <label className="field-label" htmlFor="assistant-question">
            Ask a Civilian Welfare Question
          </label>
          <span className="char-counter" aria-hidden="true">
            {question.length} / 500
          </span>
        </div>
        <input
          id="assistant-question"
          className="text-input"
          type="text"
          maxLength={500}
          autoComplete="off"
          aria-invalid={hasError ? 'true' : undefined}
          value={question}
          onChange={(event) => {
            onChange(event.target.value);
          }}
          placeholder="e.g. How can a dependent apply for PMSS scholarship?"
          aria-describedby="assistant-opsec-hint"
        />
        <span id="assistant-opsec-hint" className="field-hint">
          Civilian welfare only — do not enter deployment dates, unit locations, or service/Aadhaar
          numbers.
        </span>
      </div>
      <button className="button" type="submit" disabled={isLoading}>
        <Send className="icon" size={16} aria-hidden="true" />
        <span>Get Welfare Guidance</span>
      </button>
    </form>
  );
}

/** Interactive multilingual AI welfare guide page. */
export function AssistantPage({ language, onLanguageChange }: AssistantPageProps): JSX.Element {
  const copy = UI_COPY[language];
  const [question, setQuestion] = useState('');
  const assistant = useAssistant(language);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const submitted = question;
    if (submitted.trim().length > 0) {
      setQuestion('');
    }
    void assistant.askQuestion(submitted);
  };

  return (
    <section className="page-section" aria-labelledby="assistant-heading">
      <div className="page-header">
        <h1 id="assistant-heading">{copy.assistantTitle}</h1>
        <p className="page-intro">{copy.assistantIntro}</p>
      </div>
      <div className="card">
        <div className="field-row field-row--start" style={{ marginBottom: '1rem' }}>
          <BeneficiarySelector
            id="assistant-beneficiary"
            value={assistant.beneficiary}
            onChange={assistant.setBeneficiary}
          />
          <LanguageSelector
            id="assistant-language"
            label={copy.languageLabel}
            value={language}
            onChange={onLanguageChange}
          />
        </div>
        <QuickActions
          language={language}
          disabled={assistant.isLoading}
          onSelect={(prompt) => {
            void assistant.askQuestion(prompt);
          }}
        />
        <QuestionForm
          question={question}
          isLoading={assistant.isLoading}
          hasError={Boolean(assistant.errorMessage)}
          onChange={setQuestion}
          onSubmit={handleSubmit}
        />
      </div>
      {assistant.isLoading && <BusyIndicator message="Looking up verified welfare records..." />}
      {assistant.errorMessage && <FailureNotice message={assistant.errorMessage} />}
      <FallbackSchemePanel schemes={assistant.fallbackSchemes} />
      <ChatMessageList messages={assistant.messages} />
    </section>
  );
}
