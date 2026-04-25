import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Reports from './Reports';

describe('Reports', () => {
  test('shows loading, then list, then opens and closes details', async () => {
    const fetchReports = jest.fn().mockResolvedValueOnce([
      {
        id: 'rpt-1',
        title: 'Weekly Performance',
        description: 'Test description',
        updatedAt: '2026-04-24T10:30:00.000Z',
        status: 'Ready',
        metrics: [{ label: 'Completion rate', value: '92%' }],
      },
    ]);

    render(<Reports fetchReports={fetchReports} />);

    expect(screen.getByText(/loading reports/i)).toBeInTheDocument();
    expect(await screen.findByText('Weekly Performance')).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /open report weekly performance/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Weekly Performance' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /close report details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('renders empty state when no reports are returned', async () => {
    const fetchReports = jest.fn().mockResolvedValueOnce([]);
    render(<Reports fetchReports={fetchReports} />);

    expect(await screen.findByText(/no reports yet/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create report/i })).toBeInTheDocument();
  });

  test('renders error state and retries successfully', async () => {
    const fetchReports = jest
      .fn()
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce([
        {
          id: 'rpt-2',
          title: 'Quality Audit',
          updatedAt: '2026-04-24T10:30:00.000Z',
          status: 'Ready',
          metrics: [],
        },
      ]);

    const user = userEvent.setup();
    render(<Reports fetchReports={fetchReports} />);

    expect(await screen.findByText(/couldn’t load reports/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByText('Quality Audit')).toBeInTheDocument();
  });
});

