import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('renders heading', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Match Predictor', level: 1 })).toBeInTheDocument();
  });
});
