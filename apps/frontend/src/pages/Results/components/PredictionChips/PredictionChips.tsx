import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import { chipSx, sx } from './styles';

interface PredictionChipsProps {
  mlCorrect: boolean;
  poissonCorrect: boolean;
}

function labelFor(correct: boolean): string {
  return correct ? '✓' : '✗';
}

function testIdFor(model: string, correct: boolean): string {
  return correct ? `${model}-correct` : `${model}-wrong`;
}

export function PredictionChips({ mlCorrect, poissonCorrect }: Readonly<PredictionChipsProps>): JSX.Element {
  return (
    <Stack direction="row" spacing={1} sx={sx.chips}>
      <Chip
        label={`ML ${labelFor(mlCorrect)}`}
        size="small"
        sx={chipSx(mlCorrect)}
        data-testid={testIdFor('ml', mlCorrect)}
      />
      <Chip
        label={`Poi ${labelFor(poissonCorrect)}`}
        size="small"
        sx={chipSx(poissonCorrect)}
        data-testid={testIdFor('poisson', poissonCorrect)}
      />
    </Stack>
  );
}
