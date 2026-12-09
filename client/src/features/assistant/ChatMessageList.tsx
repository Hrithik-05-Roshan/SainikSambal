// Accessible live-region transcript rendering plain-text AI answers and HTTPS citations.

import { ShieldCheck, User } from 'lucide-react';
import type { JSX } from 'react';
import { ExternalPortalLink } from '../../components/ExternalPortalLink.tsx';
import type { CitationItem } from '../../lib/api-types.ts';

/** Single dialogue turn rendered in the welfare guide transcript. */
export interface DialogueMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  citations?: CitationItem[];
  disclaimer?: string;
}

/** Polite live-region list announcing assistant answers and verified source links. */
export function ChatMessageList({
  messages,
}: {
  messages: readonly DialogueMessage[];
}): JSX.Element {
  return (
    <div aria-live="polite" aria-label="Welfare guide conversation">
      {messages.length === 0 ? (
        <p className="muted-text">
          Select a suggested question above or type your civilian welfare question below.
        </p>
      ) : (
        <ul className="chat-log">
          {messages.map((message) => (
            <li
              key={message.id}
              className={
                message.sender === 'assistant'
                  ? 'chat-message chat-message--assistant'
                  : 'chat-message chat-message--user'
              }
            >
              <p className="field-label" style={{ marginBottom: '0.5rem' }}>
                {message.sender === 'assistant' ? (
                  <>
                    <ShieldCheck className="icon" size={16} aria-hidden="true" />
                    <span>Sainik Sambal Guide</span>
                  </>
                ) : (
                  <>
                    <User className="icon" size={16} aria-hidden="true" />
                    <span>Your Question</span>
                  </>
                )}
              </p>
              <p className="chat-message__body">{message.text}</p>
              {message.citations && message.citations.length > 0 && (
                <div>
                  <p className="field-label">Verified Official Sources</p>
                  <ul className="citation-list">
                    {message.citations.map((citation) => (
                      <li key={citation.url}>
                        <ExternalPortalLink url={citation.url} label={citation.title} />{' '}
                        <span className="muted-text">({citation.authority})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {message.disclaimer && <p className="muted-text">{message.disclaimer}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
