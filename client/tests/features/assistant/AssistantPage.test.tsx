// UI and hook tests for AssistantPage: typed ask, quick chips, citations, and 502 fallback.

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AssistantPage } from '../../../src/features/assistant/AssistantPage.tsx';
import * as api from '../../../src/lib/api.ts';
import { ServiceError } from '../../../src/lib/api.ts';

describe('AssistantPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('submits typed welfare question with language/beneficiary and renders grounded citations', async () => {
    const querySpy = vi.spyOn(api, 'queryWelfareGuide').mockResolvedValueOnce({
      answer: '- Relevant Scheme(s): PMSS Scholarship.',
      language: 'en',
      cached: false,
      citations: [
        {
          id: 'pmss-scholarship',
          title: 'Kendriya Sainik Board — PMSS',
          authority: 'Kendriya Sainik Board (KSB)',
          url: 'https://ksb.gov.in/pmss-new.htm',
        },
      ],
      matchedSchemes: [{ id: 'pmss-scholarship', title: 'PMSS' }],
      disclaimer: 'Informational only.',
    });

    const user = userEvent.setup();
    render(<AssistantPage language="en" onLanguageChange={vi.fn()} />);

    await user.selectOptions(
      screen.getByLabelText('Family Category (Optional)'),
      'dependent_child',
    );
    await user.type(
      screen.getByLabelText('Ask a Civilian Welfare Question'),
      'PMSS eligibility rules',
    );
    await user.click(screen.getByRole('button', { name: 'Get Welfare Guidance' }));

    expect(querySpy).toHaveBeenCalledWith({
      question: 'PMSS eligibility rules',
      language: 'en',
      beneficiary: 'dependent_child',
    });
    expect(await screen.findByText('- Relevant Scheme(s): PMSS Scholarship.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kendriya Sainik Board — PMSS' })).toHaveAttribute(
      'href',
      'https://ksb.gov.in/pmss-new.htm',
    );
  });

  it('triggers quick-action prompt chips and blocks empty input cleanly', async () => {
    const querySpy = vi.spyOn(api, 'queryWelfareGuide').mockResolvedValueOnce({
      answer: 'ECHS guidance.',
      language: 'en',
      cached: false,
      citations: [],
      matchedSchemes: [],
      disclaimer: 'Informational only.',
    });

    const user = userEvent.setup();
    render(<AssistantPage language="en" onLanguageChange={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Get Welfare Guidance' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/enter a civilian welfare question/i);
    expect(screen.getByLabelText('Ask a Civilian Welfare Question')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(querySpy).not.toHaveBeenCalled();

    await user.click(
      screen.getByRole('button', {
        name: 'What documents are required for an ECHS 64KB Smart Card?',
      }),
    );
    expect(await screen.findByText('ECHS guidance.')).toBeInTheDocument();
  });

  it('surfaces verified matching schemes as fallback when Gemini returns 502 GEMINI_UNAVAILABLE', async () => {
    vi.spyOn(api, 'queryWelfareGuide').mockRejectedValueOnce(
      new ServiceError(
        502,
        'GEMINI_UNAVAILABLE',
        'The AI welfare guide is temporarily unavailable.',
      ),
    );
    vi.spyOn(api, 'fetchSchemes').mockResolvedValueOnce({
      schemes: [
        {
          id: 'echs-comprehensive-healthcare',
          title: 'Ex-Servicemen Contributory Health Scheme (ECHS)',
          category: 'healthcare',
          beneficiaries: ['veteran_family'],
          authority: 'Central Organisation ECHS',
          summary: 'Cashless healthcare.',
          requiredDocuments: ['PPO'],
          applicationSteps: ['Register online'],
          sourceTitle: 'ECHS',
          sourceUrl: 'https://www.echs.gov.in/',
        },
      ],
      total: 1,
    });

    const user = userEvent.setup();
    render(<AssistantPage language="en" onLanguageChange={vi.fn()} />);

    await user.type(screen.getByLabelText('Ask a Civilian Welfare Question'), 'ECHS card help');
    await user.click(screen.getByRole('button', { name: 'Get Welfare Guidance' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/temporarily unavailable/i);
    expect(
      await screen.findByRole('heading', { name: 'Verified Matching Schemes (Offline Directory)' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Ex-Servicemen Contributory Health Scheme (ECHS)' }),
    ).toBeInTheDocument();
  });
});
