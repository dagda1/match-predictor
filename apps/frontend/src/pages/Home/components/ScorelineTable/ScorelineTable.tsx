import type { MRT_ColumnDef } from '@cutting/material-react-table';
import { MaterialReactTable, useMaterialReactTable } from '@cutting/material-react-table';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';

import type { Scoreline } from '~/api/types';
import type { ModelVariant } from '~/pages/Home/components/ModelProbBars/ModelProbBars';

import { getChipSx, sx } from './styles';

interface Props {
  scorelines: Scoreline[];
  revealed: number | null;
  variant: ModelVariant;
}

function pct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function ScorelineTable({ scorelines, revealed, variant }: Readonly<Props>): JSX.Element {
  const rows = useMemo(() => (revealed !== null ? scorelines.slice(0, revealed) : scorelines), [scorelines, revealed]);

  const columns = useMemo<MRT_ColumnDef<Scoreline>[]>(
    () => [
      {
        id: 'rank',
        header: '#',
        size: 28,
        muiTableBodyCellProps: { sx: sx.rankCell },
        Cell: ({ row }) => row.index + 1,
      },
      {
        id: 'score',
        header: 'Score',
        Cell: ({ row }) => (
          <Typography variant="body2" sx={sx.score}>
            {row.original.homeGoals} – {row.original.awayGoals}
          </Typography>
        ),
      },
      {
        id: 'probability',
        header: 'Prob',
        muiTableHeadCellProps: { align: 'right', sx: sx.headCell },
        muiTableBodyCellProps: { align: 'right' },
        Cell: ({ row }) => (
          <Chip label={pct(row.original.probability)} size="small" sx={getChipSx(row.index, variant)} />
        ),
      },
    ],
    [variant],
  );

  const table = useMaterialReactTable({
    columns,
    data: rows,
    getRowId: (scoreline) => `${scoreline.homeGoals}-${scoreline.awayGoals}`,
    enableTopToolbar: false,
    enableBottomToolbar: false,
    enablePagination: false,
    enableSorting: false,
    enableColumnActions: false,
    enableColumnFilters: false,
    enableGlobalFilter: false,
    initialState: { density: 'compact' },
    muiTablePaperProps: { elevation: 0, sx: sx.paper },
    muiTableHeadCellProps: { sx: sx.headCell },
    muiTableBodyRowProps: { sx: sx.bodyRow },
  });

  return <MaterialReactTable table={table} />;
}
