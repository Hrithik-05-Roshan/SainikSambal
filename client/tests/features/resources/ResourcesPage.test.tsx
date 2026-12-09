// UI integration tests for ResourcesPage category filtering, empty state, and error handling.

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResourcesPage } from '../../../src/features/resources/ResourcesPage.tsx';
import * as api from '../../../src/lib/api.ts';
import { ServiceError } from '../../../src/lib/api.ts';

describe('ResourcesPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches resources and updates aria-pressed category tabs on click', async () => {
    const fetchSpy = vi.spyOn(api, 'fetchResources').mockResolvedValue({
      resources: [
        {
          id: 'res-telemanas',
          title: '24/7 Tele-MANAS Family Counselling',
          category: 'wellbeing',
          summary: 'Confidential psychological support.',
          accessSteps: ['Dial 14416'],
          requiredDocuments: ['None'],
          helplineOrPortal: '14416',
          sourceTitle: 'Tele-MANAS',
          sourceUrl: 'https://telemanas.mohfw.gov.in/',
        },
      ],
      total: 1,
    });

    const user = userEvent.setup();
    render(<ResourcesPage language="en" />);

    expect(await screen.findByText('24/7 Tele-MANAS Family Counselling')).toBeInTheDocument();

    const wellbeingTab = screen.getByRole('button', { name: 'Mental Well-Being & Support' });
    await user.click(wellbeingTab);
    expect(wellbeingTab).toHaveAttribute('aria-pressed', 'true');
    expect(fetchSpy).toHaveBeenLastCalledWith({ category: 'wellbeing' });
  });

  it('displays alert banner when resource loading fails', async () => {
    vi.spyOn(api, 'fetchResources').mockRejectedValueOnce(
      new ServiceError(500, 'INTERNAL', 'Resource directory offline.'),
    );

    render(<ResourcesPage language="en" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Resource directory offline.');
  });
});
