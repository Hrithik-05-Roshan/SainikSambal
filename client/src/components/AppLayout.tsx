// Global accessible application shell with skip link, navigation, language switcher, and disclaimer.

import { HeartPulse, Home, MessageSquareHeart, SearchCheck, ShieldCheck } from 'lucide-react';
import { useEffect, type JSX, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LanguageSelector } from '../features/assistant/LanguageSelector.tsx';
import type { SupportedLanguage } from '../lib/api-types.ts';
import { UI_COPY, type UiCopy } from '../lib/i18n.ts';

interface AppLayoutProps {
  language: SupportedLanguage;
  onLanguageChange: (language: SupportedLanguage) => void;
  children: ReactNode;
}

function resolvePageTitle(pathname: string, copy: UiCopy): string {
  switch (pathname) {
    case '/assistant':
      return copy.assistantTitle;
    case '/schemes':
      return copy.schemesTitle;
    case '/resources':
      return copy.resourcesTitle;
    default:
      return copy.homeTitle;
  }
}

function AppHeader({
  copy,
  language,
  onLanguageChange,
}: {
  copy: UiCopy;
  language: SupportedLanguage;
  onLanguageChange: (language: SupportedLanguage) => void;
}): JSX.Element {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link className="brand-link" to="/">
          <span className="brand-badge" aria-hidden="true">
            <ShieldCheck size={20} />
          </span>
          <span>{copy.brandName}</span>
        </Link>
        <div className="header-controls">
          <nav className="primary-nav" aria-label={copy.navAriaLabel}>
            <NavLink to="/" end>
              <Home className="icon" size={16} aria-hidden="true" />
              <span>{copy.navHome}</span>
            </NavLink>
            <NavLink to="/assistant">
              <MessageSquareHeart className="icon" size={16} aria-hidden="true" />
              <span>{copy.navAssistant}</span>
            </NavLink>
            <NavLink to="/schemes">
              <SearchCheck className="icon" size={16} aria-hidden="true" />
              <span>{copy.navSchemes}</span>
            </NavLink>
            <NavLink to="/resources">
              <HeartPulse className="icon" size={16} aria-hidden="true" />
              <span>{copy.navResources}</span>
            </NavLink>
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
  );
}

/** Shared application shell wrapping all routes. */
export function AppLayout({ language, onLanguageChange, children }: AppLayoutProps): JSX.Element {
  const copy = UI_COPY[language];
  const { pathname } = useLocation();
  const activePageTitle = resolvePageTitle(pathname, copy);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.title = `${activePageTitle} — ${copy.brandName}`;
  }, [activePageTitle, copy.brandName]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipToMain}
      </a>
      <span id="external-link-hint" className="sr-only">
        {copy.externalLinkHint}
      </span>
      <p className="sr-only" aria-live="polite">
        {activePageTitle}
      </p>
      <AppHeader copy={copy} language={language} onLanguageChange={onLanguageChange} />
      <main id="main-content" className="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="app-footer">
        <div className="app-footer__inner">
          <span className="app-footer__brand">
            <ShieldCheck className="icon" size={16} aria-hidden="true" />
            <span>{copy.brandName}</span>
          </span>
          <p style={{ marginBottom: 0 }}>{copy.footerDisclaimer}</p>
        </div>
      </footer>
    </>
  );
}
