// Automated axe-core WCAG 2.2 AA audits and programmatic design-token contrast checks.

import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppLayout } from '../src/components/AppLayout.tsx';
import { AssistantPage } from '../src/features/assistant/AssistantPage.tsx';
import { HomePage } from '../src/features/home/HomePage.tsx';
import { ResourcesPage } from '../src/features/resources/ResourcesPage.tsx';
import { SchemesPage } from '../src/features/schemes/SchemesPage.tsx';
import * as api from '../src/lib/api.ts';
import { getContrastRatio } from '../src/lib/contrast.ts';

describe('WCAG 2.2 AA Accessibility & Contrast', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(api, 'fetchSchemes').mockResolvedValue({
      schemes: [
        {
          id: 'pmss-scholarship',
          title: "Prime Minister's Scholarship Scheme (PMSS)",
          category: 'education',
          beneficiaries: ['dependent_child'],
          authority: 'Kendriya Sainik Board (KSB)',
          summary: 'Scholarship for professional degree courses.',
          requiredDocuments: ['ESM Certificate', 'Bonafide Certificate'],
          applicationSteps: ['Apply on KSB portal'],
          sourceTitle: 'KSB PMSS',
          sourceUrl: 'https://ksb.gov.in/pmss-new.htm',
        },
      ],
      total: 1,
    });
    vi.spyOn(api, 'fetchResources').mockResolvedValue({
      resources: [
        {
          id: 'res-echs',
          title: 'ECHS Polyclinic Registration',
          category: 'healthcare',
          summary: 'Cashless healthcare via polyclinics.',
          accessSteps: ['Carry ECHS Smart Card'],
          requiredDocuments: ['64KB ECHS Smart Card'],
          helplineOrPortal: '1800-114-115',
          sourceTitle: 'ECHS Portal',
          sourceUrl: 'https://www.echs.gov.in/',
        },
      ],
      total: 1,
    });
  });

  it('passes programmatic WCAG AA (>= 4.5:1) contrast ratios for all design-token pairs', () => {
    const pairs: [string, string, string][] = [
      ['text on surface', '#1a1d23', '#ffffff'],
      ['text on bg', '#1a1d23', '#f5f7fa'],
      ['text on surface-raised', '#1a1d23', '#eef1f6'],
      ['text-muted on surface', '#5f6b7a', '#ffffff'],
      ['text-muted on bg', '#5f6b7a', '#f5f7fa'],
      ['on-accent on accent-strong', '#ffffff', '#004a99'],
      ['on-accent on comfortable', '#ffffff', '#198754'],
      ['on-accent on busy', '#ffffff', '#8f5200'],
      ['on-accent on critical', '#ffffff', '#cc2936'],
    ];

    for (const [label, fg, bg] of pairs) {
      expect(getContrastRatio(fg, bg), `${label} contrast`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('has zero axe-core violations on HomePage', async () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout language="en" onLanguageChange={vi.fn()}>
          <HomePage language="en" />
        </AppLayout>
      </MemoryRouter>,
    );
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('has zero axe-core violations on AssistantPage', async () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout language="en" onLanguageChange={vi.fn()}>
          <AssistantPage language="en" onLanguageChange={vi.fn()} />
        </AppLayout>
      </MemoryRouter>,
    );
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('has zero axe-core violations on SchemesPage after loading schemes', async () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout language="en" onLanguageChange={vi.fn()}>
          <SchemesPage language="en" />
        </AppLayout>
      </MemoryRouter>,
    );
    await screen.findByRole('heading', { name: "Prime Minister's Scholarship Scheme (PMSS)" });
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('has zero axe-core violations on ResourcesPage after loading resources', async () => {
    const { container } = render(
      <MemoryRouter>
        <AppLayout language="en" onLanguageChange={vi.fn()}>
          <ResourcesPage language="en" />
        </AppLayout>
      </MemoryRouter>,
    );
    await screen.findByText('ECHS Polyclinic Registration');
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });
});
