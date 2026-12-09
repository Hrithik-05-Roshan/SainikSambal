// Safe HTTPS-only external link component announcing new-tab navigation to screen readers.

import { ExternalLink } from 'lucide-react';
import type { JSX } from 'react';
import { safeExternalUrl } from '../lib/api.ts';

interface ExternalPortalLinkProps {
  url: string;
  label: string;
}

/** Renders an official HTTPS portal link with noopener/noreferrer and new-tab hint. */
export function ExternalPortalLink({ url, label }: ExternalPortalLinkProps): JSX.Element {
  const safeUrl = safeExternalUrl(url);
  if (!safeUrl) {
    return <span>{label}</span>;
  }

  return (
    <a
      className="external-link"
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby="external-link-hint"
    >
      <span>{label}</span>
      <ExternalLink className="icon" size={15} aria-hidden="true" />
    </a>
  );
}
