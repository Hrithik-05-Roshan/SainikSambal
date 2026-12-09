// Root application routing, lazy route loading, landmarks, and 5-locale UI switching tests.

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/App.tsx';
import * as api from '../src/lib/api.ts';

describe('App routing and global shell', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    document.documentElement.lang = 'en';
  });

  it('renders home orientation, safety notice, skip link, and footer disclaimer', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#main-content',
    );
    expect(
      screen.getByRole('heading', { name: 'Civilian Welfare Support for Military Families' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Civilian Welfare Scope/i })).toBeInTheDocument();
    expect(screen.getByText(/does not replace Kendriya Sainik Board/i)).toBeInTheDocument();
  });

  it('updates UI copy and <html lang> when switching language globally', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    await user.selectOptions(screen.getByLabelText('Language'), 'hi');
    expect(document.documentElement.lang).toBe('hi');
    expect(
      screen.getByRole('heading', { name: 'सैन्य परिवारों के लिए नागरिक कल्याण सहायता' }),
    ).toBeInTheDocument();
  });

  it('lazy-loads /assistant, /schemes, and /resources and falls back to / on unknown route', async () => {
    vi.spyOn(api, 'fetchSchemes').mockResolvedValue({ schemes: [], total: 0 });
    vi.spyOn(api, 'fetchResources').mockResolvedValue({ resources: [], total: 0 });
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: 'Civilian Welfare Support for Military Families' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Welfare Guide' }));
    expect(await screen.findByRole('heading', { name: 'AI Welfare Guide' })).toBeInTheDocument();
    expect(document.title).toContain('AI Welfare Guide');

    await user.click(screen.getByRole('link', { name: 'Scheme Explorer' }));
    expect(
      await screen.findByRole('heading', { name: 'Welfare Scheme Explorer & Eligibility' }),
    ).toBeInTheDocument();
    expect(document.title).toContain('Welfare Scheme Explorer & Eligibility');

    await user.click(screen.getByRole('link', { name: 'Resources' }));
    expect(
      await screen.findByRole('heading', { name: 'Healthcare, Education & Document Hub' }),
    ).toBeInTheDocument();
    expect(document.title).toContain('Healthcare, Education & Document Hub');
  });
});
