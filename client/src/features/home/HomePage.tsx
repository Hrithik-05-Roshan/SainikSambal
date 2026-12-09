// Home and orientation page introducing Sainik Sambal safety scope and primary journeys.

import {
  ArrowRight,
  BookOpenCheck,
  HeartPulse,
  Languages,
  Lock,
  MessageSquareHeart,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import type { SupportedLanguage } from '../../lib/api-types.ts';
import { UI_COPY, type UiCopy } from '../../lib/i18n.ts';

function HeroBanner({ copy }: { copy: UiCopy }): JSX.Element {
  return (
    <div className="hero-banner">
      <span className="hero-eyebrow">
        <ShieldCheck className="icon" size={16} aria-hidden="true" />
        <span>Verified Civilian Welfare Portal</span>
      </span>
      <h1 id="home-heading">{copy.homeTitle}</h1>
      <p className="page-intro">{copy.homeIntro}</p>

      <div className="hero-actions">
        <Link className="button" to="/assistant">
          <span>{copy.askGuideCta}</span>
          <ArrowRight className="icon btn-arrow" size={17} aria-hidden="true" />
        </Link>
        <Link className="button button--secondary" to="/schemes">
          <span>{copy.exploreSchemesCta}</span>
        </Link>
      </div>

      <div className="trust-strip">
        <div className="trust-stat">
          <span className="trust-stat__icon" aria-hidden="true">
            <BookOpenCheck size={17} />
          </span>
          <span>12 Verified Welfare Schemes</span>
        </div>
        <div className="trust-stat">
          <span className="trust-stat__icon" aria-hidden="true">
            <Languages size={17} />
          </span>
          <span>5 Indian Languages</span>
        </div>
        <div className="trust-stat">
          <span className="trust-stat__icon" aria-hidden="true">
            <Lock size={17} />
          </span>
          <span>OPSEC Safe · Zero PII Stored</span>
        </div>
      </div>
    </div>
  );
}

function JourneyCards({ copy }: { copy: UiCopy }): JSX.Element {
  return (
    <div className="grid-three">
      <article className="card card--interactive feature-card">
        <span className="icon-badge" aria-hidden="true">
          <MessageSquareHeart size={20} />
        </span>
        <h2>{copy.navAssistant}</h2>
        <p>{copy.assistantIntro}</p>
        <Link className="button" to="/assistant">
          <span>{copy.askGuideCta}</span>
          <ArrowRight className="icon btn-arrow" size={16} aria-hidden="true" />
        </Link>
      </article>

      <article className="card card--interactive feature-card">
        <span className="icon-badge icon-badge--comfortable" aria-hidden="true">
          <SearchCheck size={20} />
        </span>
        <h2>{copy.navSchemes}</h2>
        <p>{copy.schemesIntro}</p>
        <Link className="button" to="/schemes">
          <span>{copy.exploreSchemesCta}</span>
          <ArrowRight className="icon btn-arrow" size={16} aria-hidden="true" />
        </Link>
      </article>

      <article className="card card--interactive feature-card">
        <span className="icon-badge icon-badge--busy" aria-hidden="true">
          <HeartPulse size={20} />
        </span>
        <h2>{copy.navResources}</h2>
        <p>{copy.resourcesIntro}</p>
        <Link className="button" to="/resources">
          <span>{copy.browseResourcesCta}</span>
          <ArrowRight className="icon btn-arrow" size={16} aria-hidden="true" />
        </Link>
      </article>
    </div>
  );
}

/** Landing page orienting military families to civilian welfare tools. */
export function HomePage({ language }: { language: SupportedLanguage }): JSX.Element {
  const copy = UI_COPY[language];

  return (
    <section className="page-section" aria-labelledby="home-heading">
      <HeroBanner copy={copy} />

      <article className="card card--notice" aria-labelledby="safety-notice-heading">
        <span className="icon-badge" style={{ marginBottom: 0 }} aria-hidden="true">
          <ShieldCheck size={20} />
        </span>
        <div>
          <h2 id="safety-notice-heading">{copy.safetyHeading}</h2>
          <p style={{ marginBottom: 0 }}>{copy.safetyBody}</p>
        </div>
      </article>

      <JourneyCards copy={copy} />
    </section>
  );
}
