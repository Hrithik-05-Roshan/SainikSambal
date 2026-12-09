// Stateful hook managing scheme filters, eligibility checks, and local checklist state.

import { useCallback, useEffect, useMemo, useState } from 'react';
import { checkEligibility, fetchSchemes, ServiceError } from '../../lib/api.ts';
import type {
  BeneficiaryGroup,
  EligibilityRequest,
  EligibilityResult,
  WelfareCategory,
  WelfareScheme,
} from '../../lib/api-types.ts';

/** Public state and actions exposed by useSchemes. */
export interface UseSchemesResult {
  schemes: readonly WelfareScheme[];
  searchQuery: string;
  category: WelfareCategory | '';
  beneficiary: BeneficiaryGroup | '';
  isLoading: boolean;
  isEvaluating: boolean;
  errorMessage: string | null;
  eligibilityById: ReadonlyMap<string, EligibilityResult>;
  consolidatedDocuments: readonly string[];
  selectedScheme: WelfareScheme | null;
  checkedDocs: ReadonlySet<string>;
  setSearchQuery: (q: string) => void;
  setCategory: (cat: WelfareCategory | '') => void;
  setBeneficiary: (ben: BeneficiaryGroup | '') => void;
  selectScheme: (scheme: WelfareScheme) => void;
  toggleDocument: (docName: string) => void;
  evaluateProfile: (profile: EligibilityRequest) => Promise<void>;
}

function buildSchemeFilters(
  category: WelfareCategory | '',
  beneficiary: BeneficiaryGroup | '',
  searchQuery: string,
) {
  return {
    ...(category !== '' ? { category } : {}),
    ...(beneficiary !== '' ? { beneficiary } : {}),
    ...(searchQuery.trim().length > 0 ? { q: searchQuery.trim() } : {}),
  };
}

function useCatalogLoader(
  category: WelfareCategory | '',
  beneficiary: BeneficiaryGroup | '',
  searchQuery: string,
  onError: (msg: string | null) => void,
) {
  const [schemes, setSchemes] = useState<WelfareScheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<WelfareScheme | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    onError(null);
    void fetchSchemes(buildSchemeFilters(category, beneficiary, searchQuery))
      .then((data) => {
        if (!active) {
          return;
        }
        setSchemes(data.schemes);
        setSelectedScheme((prev) => prev ?? data.schemes[0] ?? null);
      })
      .catch((error: unknown) => {
        if (active) {
          onError(
            error instanceof ServiceError ? error.message : 'Unable to load welfare schemes.',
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
  }, [beneficiary, category, onError, searchQuery]);

  return { schemes, selectedScheme, isLoading, setSelectedScheme };
}

/** Coordinates scheme catalog fetching, deterministic eligibility evaluation, and local checklist. */
export function useSchemes(): UseSchemesResult {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<WelfareCategory | ''>('');
  const [beneficiary, setBeneficiary] = useState<BeneficiaryGroup | ''>('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [eligibilityResults, setEligibilityResults] = useState<EligibilityResult[]>([]);
  const [consolidatedDocuments, setConsolidatedDocuments] = useState<string[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<Set<string>>(() => new Set());
  const catalog = useCatalogLoader(category, beneficiary, searchQuery, setErrorMessage);

  const eligibilityById = useMemo(
    () => new Map(eligibilityResults.map((result) => [result.schemeId, result])),
    [eligibilityResults],
  );

  const evaluateProfile = useCallback(async (profile: EligibilityRequest): Promise<void> => {
    setIsEvaluating(true);
    setErrorMessage(null);
    try {
      const response = await checkEligibility(profile);
      setEligibilityResults(response.results);
      setConsolidatedDocuments(response.consolidatedDocuments);
    } catch (error) {
      setErrorMessage(
        error instanceof ServiceError ? error.message : 'Unable to evaluate eligibility.',
      );
    } finally {
      setIsEvaluating(false);
    }
  }, []);

  const toggleDocument = useCallback((docName: string): void => {
    setCheckedDocs((prev) => {
      const next = new Set(prev);
      if (next.has(docName)) {
        next.delete(docName);
      } else {
        next.add(docName);
      }
      return next;
    });
  }, []);

  return {
    schemes: catalog.schemes,
    searchQuery,
    category,
    beneficiary,
    isLoading: catalog.isLoading,
    isEvaluating,
    errorMessage,
    eligibilityById,
    consolidatedDocuments,
    selectedScheme: catalog.selectedScheme,
    checkedDocs,
    setSearchQuery,
    setCategory,
    setBeneficiary,
    selectScheme: catalog.setSelectedScheme,
    toggleDocument,
    evaluateProfile,
  };
}
