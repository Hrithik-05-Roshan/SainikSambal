// Stateful hook fetching and filtering curated healthcare, education, and document guides.

import { useEffect, useState } from 'react';
import { fetchResources, ServiceError } from '../../lib/api.ts';
import type { ResourceCategory, WelfareResource } from '../../lib/api-types.ts';

/** Public state and actions exposed by useResources. */
export interface UseResourcesResult {
  resources: readonly WelfareResource[];
  activeCategory: ResourceCategory | '';
  isLoading: boolean;
  errorMessage: string | null;
  setActiveCategory: (category: ResourceCategory | '') => void;
}

/** Loads and filters resources by category from /api/welfare/resources. */
export function useResources(): UseResourcesResult {
  const [resources, setResources] = useState<WelfareResource[]>([]);
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | ''>('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setErrorMessage(null);

    void fetchResources(activeCategory !== '' ? { category: activeCategory } : undefined)
      .then((data) => {
        if (active) {
          setResources(data.resources);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setErrorMessage(
            error instanceof ServiceError ? error.message : 'Unable to load welfare resources.',
          );
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeCategory]);

  return {
    resources,
    activeCategory,
    isLoading,
    errorMessage,
    setActiveCategory,
  };
}
