// React error boundary rendering an accessible fallback alert if a child crashes.

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Catches rendering errors in lazy routes and presents a safe recovery message. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI error caught by ErrorBoundary', error, info);
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="status-message status-message--error" role="alert">
          <p>Something went wrong displaying this section. Please refresh the page.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
