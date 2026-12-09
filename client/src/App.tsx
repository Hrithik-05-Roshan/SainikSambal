// Root application router with lazy-loaded feature pages, ErrorBoundary, and shared locale.

import { lazy, Suspense, useState, type JSX } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { BusyIndicator } from './components/StatusMessage.tsx';
import { HomePage } from './features/home/HomePage.tsx';
import type { SupportedLanguage } from './lib/api-types.ts';

const AssistantPage = lazy(async () => {
  const mod = await import('./features/assistant/AssistantPage.tsx');
  return { default: mod.AssistantPage };
});

const SchemesPage = lazy(async () => {
  const mod = await import('./features/schemes/SchemesPage.tsx');
  return { default: mod.SchemesPage };
});

const ResourcesPage = lazy(async () => {
  const mod = await import('./features/resources/ResourcesPage.tsx');
  return { default: mod.ResourcesPage };
});

/** Root Sainik Sambal SPA component managing active language and routes. */
export function App(): JSX.Element {
  const [language, setLanguage] = useState<SupportedLanguage>('en');

  return (
    <AppLayout language={language} onLanguageChange={setLanguage}>
      <ErrorBoundary>
        <Suspense fallback={<BusyIndicator message="Loading page..." />}>
          <Routes>
            <Route path="/" element={<HomePage language={language} />} />
            <Route
              path="/assistant"
              element={<AssistantPage language={language} onLanguageChange={setLanguage} />}
            />
            <Route path="/schemes" element={<SchemesPage language={language} />} />
            <Route path="/resources" element={<ResourcesPage language={language} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppLayout>
  );
}
