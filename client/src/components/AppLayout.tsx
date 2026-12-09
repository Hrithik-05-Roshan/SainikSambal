// Global accessible application shell with skip link, navigation, language switcher, and disclaimer.

import { useEffect, type JSX, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LanguageSelector } from '../features/assistant/LanguageSelector.tsx';
import type { SupportedLanguage } from '../lib/api-types.ts';
import { UI_COPY } from '../lib/i18n.ts';

interface AppLayoutProps {
  language: SupportedLanguage;
  onLanguageChange: (language: SupportedLanguage) => void;
  children: ReactNode;
}

/** Shared application shell wrapping all routes. */
export function AppLayout({ language, onLanguageChange, children }: AppLayoutProps): JSX.Element {
  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipToMain}
      </a>
      <header className="app-header">
        <div className="app-header__inner">
          <Link className="brand-link" to="/">
            {copy.brandName}
          </Link>
          <div className="header-controls">
            <nav className="primary-nav" aria-label="Main Navigation">
              <NavLink to="/" end>
                {copy.navHome}
              </NavLink>
              <NavLink to="/assistant">{copy.navAssistant}</NavLink>
              <NavLink to="/schemes">{copy.navSchemes}</NavLink>
              <NavLink to="/resources">{copy.navResources}</NavLink>
            </nav>
            <LanguageSelector
              id="global-language-select"
              label={copy.languageLabel}
              value={language}
              onChange={onLanguageChange}
            />
          </div>
        </div>
      </header>
      <main id="main-content" className="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="app-footer">
        <p>{copy.footerDisclaimer}</p>
      </footer>
    </>
  );
}
