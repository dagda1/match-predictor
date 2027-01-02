import type { SxProps, Theme } from '@mui/material/styles';

import type { ModelVariant } from '~/pages/Home/components/ModelProbBars/ModelProbBars';

function getChipColor(theme: Theme, variant: ModelVariant): string {
  return variant === 'ml' ? theme.palette.primary.main : theme.palette.warning.main;
}

function getChipAccentBg(theme: Theme, variant: ModelVariant): string {
  return variant === 'ml' ? theme.palette.primary.dark : theme.palette.warning.dark;
}

function getChipBg(theme: Theme, index: number, variant: ModelVariant): string {
  if (index === 0) {
    return getChipColor(theme, variant);
  }

  return index < 3 ? getChipAccentBg(theme, variant) : theme.palette.action.hover;
}

function getChipTextColor(theme: Theme, index: number, variant: ModelVariant): string {
  return index < 3 ? theme.palette.getContrastText(getChipBg(theme, index, variant)) : theme.palette.text.secondary;
}

export const sx: Record<string, SxProps<Theme>> = {
  paper: {
    bgcolor: 'transparent',
  },
  headCell: {
    fontWeight: 700,
    color: (theme: Theme) => theme.palette.text.secondary,
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  bodyRow: {
    '&:last-child td': { borderBottom: 0 },
  },
  rankCell: {
    fontWeight: 500,
    color: (theme: Theme) => theme.palette.text.secondary,
    width: 28,
  },
  score: {
    fontWeight: 600,
    fontFeatureSettings: "'tnum'",
    fontSize: '0.85rem',
  },
};

export function getChipSx(index: number, variant: ModelVariant): SxProps<Theme> {
  return (theme: Theme) => {
    return {
      fontWeight: 600,
      fontFeatureSettings: "'tnum'",
      fontSize: '0.74rem',
      height: 24,
      bgcolor: getChipBg(theme, index, variant),
      color: getChipTextColor(theme, index, variant),
    };
  };
}
