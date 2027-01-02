import { builtinThemes } from '@match-predictor/theme';
import { ThemeProvider } from '@mui/material/styles';
import type { QueryKey } from '@tanstack/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { MemoryRouter as Router } from 'react-router';

export interface SeededQuery {
  readonly key: QueryKey;
  readonly data: unknown;
}

function createTestQueryClient(seed?: readonly SeededQuery[]): QueryClient {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: seed ? Infinity : 0,
        gcTime: Infinity,
      },
    },
  });

  for (const { key, data } of seed ?? []) {
    client.setQueryData(key, data);
  }

  return client;
}

interface TestProvidersProps {
  initialEntries?: string[];
  seed?: readonly SeededQuery[];
  children: ReactNode;
}

export function TestProviders({ initialEntries, seed, children }: Readonly<TestProvidersProps>): JSX.Element {
  const [queryClient] = useState(() => createTestQueryClient(seed));

  return (
    <ThemeProvider theme={builtinThemes.light}>
      <QueryClientProvider client={queryClient}>
        <Router initialEntries={initialEntries}>{children}</Router>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
