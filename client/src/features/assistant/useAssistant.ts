// Stateful hook for AI welfare queries, validation, and verified-scheme fallback on outage.

import { useCallback, useState } from 'react';
import { fetchSchemes, queryWelfareGuide, ServiceError } from '../../lib/api.ts';
import type { BeneficiaryGroup, SupportedLanguage, WelfareScheme } from '../../lib/api-types.ts';
import type { DialogueMessage } from './ChatMessageList.tsx';

/** Public state and actions exposed by useAssistant. */
export interface UseAssistantResult {
  messages: readonly DialogueMessage[];
  beneficiary: BeneficiaryGroup | 'all';
  isLoading: boolean;
  errorMessage: string | null;
  fallbackSchemes: readonly WelfareScheme[];
  setBeneficiary: (value: BeneficiaryGroup | 'all') => void;
  askQuestion: (rawQuestion: string) => Promise<void>;
}

function nextMessageId(prefix: string): string {
  return `${prefix}-${String(Date.now())}`;
}

async function fetchFallbackSchemes(
  question: string,
  beneficiary: BeneficiaryGroup | 'all',
): Promise<WelfareScheme[]> {
  try {
    const keyword = question.split(/\s+/).find((word) => word.length >= 4);
    const result = await fetchSchemes({
      ...(beneficiary !== 'all' ? { beneficiary } : {}),
      ...(keyword ? { q: keyword } : {}),
    });
    if (result.schemes.length > 0) {
      return result.schemes.slice(0, 3);
    }
    const all = await fetchSchemes();
    return all.schemes.slice(0, 3);
  } catch {
    return [];
  }
}

/** Manages grounded assistant queries and deterministic scheme fallback on 502 outages. */
export function useAssistant(language: SupportedLanguage): UseAssistantResult {
  const [messages, setMessages] = useState<DialogueMessage[]>([]);
  const [beneficiary, setBeneficiary] = useState<BeneficiaryGroup | 'all'>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fallbackSchemes, setFallbackSchemes] = useState<WelfareScheme[]>([]);

  const askQuestion = useCallback(
    async (rawQuestion: string): Promise<void> => {
      const question = rawQuestion.trim();
      if (question.length === 0) {
        setErrorMessage('Please enter a civilian welfare question before submitting.');
        return;
      }
      setErrorMessage(null);
      setFallbackSchemes([]);
      setIsLoading(true);
      setMessages((prev) => [
        ...prev,
        { id: nextMessageId('user'), sender: 'user', text: question },
      ]);
      try {
        const reply = await queryWelfareGuide({
          question,
          language,
          ...(beneficiary !== 'all' ? { beneficiary } : {}),
        });
        const assistantMsg: DialogueMessage = {
          id: nextMessageId('assistant'),
          sender: 'assistant',
          text: reply.answer,
          citations: reply.citations,
          disclaimer: reply.disclaimer,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (error) {
        const msg =
          error instanceof ServiceError
            ? error.message
            : 'Unable to retrieve welfare guidance right now.';
        setErrorMessage(msg);
        if (error instanceof ServiceError && error.code === 'GEMINI_UNAVAILABLE') {
          setFallbackSchemes(await fetchFallbackSchemes(question, beneficiary));
        }
      } finally {
        setIsLoading(false);
      }
    },
    [beneficiary, language],
  );

  return {
    messages,
    beneficiary,
    isLoading,
    errorMessage,
    fallbackSchemes,
    setBeneficiary,
    askQuestion,
  };
}
