// Home and orientation page introducing Sainik Sambal safety scope and primary journeys.

import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import type { SupportedLanguage } from '../../lib/api-types.ts';
import { UI_COPY } from '../../lib/i18n.ts';

/** Landing page orienting military families to civilian welfare tools. */
export function HomePage({ language }: { language: SupportedLanguage }): JSX.Element {
  const copy = UI_COPY[language];

  return (
    <section aria-labelledby="home-heading">
      <h1 id="home-heading">{copy.homeTitle}</h1>
      <p className="page-intro">{copy.homeIntro}</p>

      <article className="card card--notice" aria-labelledby="safety-notice-heading">
        <h2 id="safety-notice-heading">{copy.safetyHeading}</h2>
        <p>{copy.safetyBody}</p>
      </article>

      <div className="grid-three">
        <article className="card">
          <h2>{copy.navAssistant}</h2>
          <p>{copy.assistantIntro}</p>
          <Link className="button" to="/assistant">
            {copy.askGuideCta}
          </Link>
        </article>

        <article className="card">
          <h2>{copy.navSchemes}</h2>
          <p>{copy.schemesIntro}</p>
          <Link className="button" to="/schemes">
            {copy.exploreSchemesCta}
          </Link>
        </article>

        <article className="card">
          <h2>{copy.navResources}</h2>
          <p>{copy.resourcesIntro}</p>
          <Link className="button" to="/resources">
            {copy.browseResourcesCta}
          </Link>
        </article>
      </div>
    </section>
  );
}
