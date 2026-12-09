// Integration UI tests for SchemesPage filtering, eligibility evaluation, and checklists.

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SchemesPage } from '../../../src/features/schemes/SchemesPage.tsx';
import * as api from '../../../src/lib/api.ts';

const MOCK_SCHEMES = [
  {
    id: 'pmss-scholarship',
    title: "Prime Minister's Scholarship Scheme (PMSS)",
    category: 'education' as const,
    beneficiaries: ['dependent_child' as const],
    authority: 'Kendriya Sainik Board (KSB)',
    summary: 'Scholarship for professional degrees.',
    requiredDocuments: ['ZSB ESM Certificate', 'Institute Bonafide'],
    applicationSteps: ['Apply on KSB portal'],
    sourceTitle: 'KSB PMSS',
    sourceUrl: 'https://ksb.gov.in/pmss-new.htm',
  },
  {
    id: 'echs-comprehensive-healthcare',
    title: 'Ex-Servicemen Contributory Health Scheme (ECHS)',
    category: 'healthcare' as const,
    beneficiaries: ['veteran_family' as const],
    authority: 'Central Organisation ECHS',
    summary: 'Cashless healthcare.',
    requiredDocuments: ['PPO Copy'],
    applicationSteps: ['Register ECHS Smart Card'],
    sourceTitle: 'ECHS Portal',
    sourceUrl: 'https://www.echs.gov.in/',
  },
];

describe('SchemesPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('loads schemes, filters, evaluates eligibility, and updates document checklist', async () => {
    const fetchSpy = vi
      .spyOn(api, 'fetchSchemes')
      .mockResolvedValue({ schemes: MOCK_SCHEMES, total: 2 });
    const eligSpy = vi.spyOn(api, 'checkEligibility').mockResolvedValueOnce({
      evaluatedAt: '2026-01-01T00:00:00Z',
      results: [
        {
          schemeId: 'pmss-scholarship',
          title: MOCK_SCHEMES[0]!.title,
          category: 'education',
          authority: MOCK_SCHEMES[0]!.authority,
          status: 'eligible',
          reasons: ['Beneficiary category matches scheme scope.'],
          requiredDocuments: MOCK_SCHEMES[0]!.requiredDocuments,
          applicationSteps: MOCK_SCHEMES[0]!.applicationSteps,
          sourceTitle: MOCK_SCHEMES[0]!.sourceTitle,
          sourceUrl: MOCK_SCHEMES[0]!.sourceUrl,
        },
      ],
      consolidatedDocuments: MOCK_SCHEMES[0]!.requiredDocuments,
    });

    const user = userEvent.setup();
    render(<SchemesPage language="en" />);

    expect(
      await screen.findByRole('heading', { name: MOCK_SCHEMES[0]!.title }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Search Schemes by Keyword'), 'ECHS');
    await user.selectOptions(screen.getByLabelText('Category'), 'healthcare');
    await user.selectOptions(screen.getByLabelText('Beneficiary Group'), 'veteran_family');
    expect(fetchSpy).toHaveBeenLastCalledWith({
      category: 'healthcare',
      beneficiary: 'veteran_family',
      q: 'ECHS',
    });

    await user.click(screen.getByRole('button', { name: 'View Steps & Checklist' }));
    expect(screen.getByLabelText('PPO Copy')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Beneficiary Status'), 'dependent_child');
    await user.selectOptions(screen.getByLabelText('Dependent Education Stage'), 'undergraduate');
    await user.selectOptions(screen.getByLabelText('Civilian Income Bracket'), 'below_threshold');
    await user.click(screen.getByLabelText('Include medical treatment or ECHS care needs'));
    await user.click(screen.getByRole('button', { name: 'Evaluate Eligibility' }));

    expect(eligSpy).toHaveBeenCalledWith({
      beneficiary: 'dependent_child',
      educationStage: 'undergraduate',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: true,
    });
    expect(await screen.findByText('Eligible')).toBeInTheDocument();

    await user.click(screen.getByLabelText('PPO Copy'));
    expect(screen.getByText(/1 of 1 documents ready/i)).toBeInTheDocument();
  });

  it('renders empty-state guidance when no schemes match filters', async () => {
    vi.spyOn(api, 'fetchSchemes').mockResolvedValue({ schemes: [], total: 0 });
    render(<SchemesPage language="en" />);
    expect(
      await screen.findByText(/No welfare schemes match your current search filters/i),
    ).toBeInTheDocument();
  });
});
