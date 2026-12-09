// Accessible loading and error status banners using live regions.

import { AlertCircle } from 'lucide-react';
import type { JSX } from 'react';

/** Displays a polite screen-reader status indicator during async operations. */
export function BusyIndicator({ message }: { message: string }): JSX.Element {
  return (
    <p className="status-message" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

/** Displays an assertive alert banner when an API or validation error occurs. */
export function FailureNotice({ message }: { message: string }): JSX.Element {
  return (
    <p className="status-message status-message--error" role="alert">
      <AlertCircle className="icon" size={18} aria-hidden="true" />
      <span>
        <strong>Notice:</strong> {message}
      </span>
    </p>
  );
}
