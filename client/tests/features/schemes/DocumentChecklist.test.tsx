// Unit tests for interactive DocumentChecklist readiness counter and steps.

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DocumentChecklist } from '../../../src/features/schemes/DocumentChecklist.tsx';

describe('DocumentChecklist', () => {
  it('displays live document readiness count and invokes toggle callback', async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();

    render(
      <DocumentChecklist
        title="PMSS Scholarship"
        steps={['Step 1: Register', 'Step 2: Upload']}
        documents={['Discharge Book', 'Bonafide Certificate']}
        checkedDocs={new Set(['Discharge Book'])}
        onToggleDoc={onToggle}
      />,
    );

    expect(screen.getByText(/1 of 2 documents ready/i)).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
    expect(screen.getByText('Step 1: Register')).toBeInTheDocument();

    const bonafideBox = screen.getByLabelText('Bonafide Certificate');
    await user.click(bonafideBox);
    expect(onToggle).toHaveBeenCalledWith('Bonafide Certificate');
  });
});
