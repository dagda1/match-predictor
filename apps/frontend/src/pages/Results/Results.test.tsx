import { TestProviders } from '@match-predictor/test-utils';
import { render, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';

import type { ResultsResponse } from '~/api/types';

import { Results } from './Results';

const START_DATE = '2027-06-07';
const END_DATE = '2027-06-13';

function emptyWeek(ended: boolean): ResultsResponse {
  return {
    matches: [],
    summary: { mlCorrect: 0, mlTotal: 0, poissonCorrect: 0, poissonTotal: 0 },
    earlierMatchDate: '2027-05-30',
    laterMatchDate: null,
    season: { name: '2026-27', lastMatchDate: '2027-05-30 15:00:00', ended },
  };
}

function renderResults(results: ResultsResponse) {
  render(
    <TestProviders
      initialEntries={[`/results/${START_DATE}/${END_DATE}`]}
      seed={[{ key: ['results', START_DATE, END_DATE], data: results }]}
    >
      <Routes>
        <Route path="results/:startDate/:endDate" element={<Results />} />
      </Routes>
    </TestProviders>,
  );
}

describe('Results', () => {
  it('shows the season has ended on a week after the last match of an ended season', () => {
    renderResults(emptyWeek(true));

    expect(screen.getByTestId('season-ended')).toBeInTheDocument();
    expect(screen.queryByTestId('no-matches')).not.toBeInTheDocument();
  });

  it('shows no matches this week when the season has not ended', () => {
    renderResults(emptyWeek(false));

    expect(screen.getByTestId('no-matches')).toBeInTheDocument();
    expect(screen.queryByTestId('season-ended')).not.toBeInTheDocument();
  });
});
