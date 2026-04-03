'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

type RuleStatus = 'Active' | 'Sending error' | 'Not Active';

interface AlertRule {
  id: number;
  enabled: boolean;
  status: RuleStatus;
  name: string;
  description: string;
  scope: string;
  recipients: string;
}

const rules: AlertRule[] = [
  {
    id: 1,
    enabled: true,
    status: 'Active',
    name: 'Linux agents connectivity',
    description: 'Alert if any Linux agent is disconnected for more than 5 minutes',
    scope: '5 agents',
    recipients: 'SF Support – Nightwatch',
  },
  {
    id: 2,
    enabled: true,
    status: 'Active',
    name: 'Linux agents connectivity',
    description: 'Alert if any Linux agent is disconnected for more than 5 minutes',
    scope: '20 agents',
    recipients: 'SF Support – Nightwatch',
  },
  {
    id: 3,
    enabled: true,
    status: 'Sending error',
    name: 'Linux agents connectivity',
    description: 'Alert if any Linux agent is disconnected for more than 5 minutes',
    scope: '20 agents',
    recipients: 'SF Support – Nightwatch',
  },
  {
    id: 4,
    enabled: false,
    status: 'Not Active',
    name: 'Linux agents connectivity',
    description: 'Alert if any Linux agent is disconnected for more than 5 minutes',
    scope: '20 agents',
    recipients: 'SF Support – Nightwatch',
  },
  {
    id: 5,
    enabled: false,
    status: 'Not Active',
    name: 'Linux agents connectivity',
    description: 'Alert if any Linux agent is disconnected for more than 5 minutes',
    scope: '20 agents',
    recipients: 'SF Support – Nightwatch',
  },
];

function StatusChip({ status }: { status: RuleStatus }) {
  switch (status) {
    case 'Active':
      return (
        <Chip
          icon={<CheckCircleRoundedIcon />}
          label="Active"
          color="success"
          size="small"
          variant="outlined"
        />
      );
    case 'Sending error':
      return (
        <Chip
          icon={<ErrorRoundedIcon />}
          label="Sending error"
          color="warning"
          size="small"
          variant="outlined"
        />
      );
    case 'Not Active':
      return (
        <Chip
          icon={<CancelRoundedIcon />}
          label="Not Active"
          size="small"
          variant="outlined"
        />
      );
  }
}

function ActionsCell({ id }: { id: number }) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <>
      <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
        <MoreVertRoundedIcon fontSize="small" />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        <MenuItem onClick={() => setAnchorEl(null)}>Edit</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Duplicate</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)} sx={{ color: 'error.main' }}>
          Delete
        </MenuItem>
      </Menu>
    </>
  );
}

const columns: GridColDef<AlertRule>[] = [
  {
    field: 'status',
    headerName: 'Status',
    width: 200,
    sortable: true,
    renderCell: (params: GridRenderCellParams<AlertRule>) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, height: '100%' }}>
        <Switch checked={params.row.enabled} size="small" />
        <StatusChip status={params.row.status} />
      </Box>
    ),
  },
  {
    field: 'name',
    headerName: 'Name',
    flex: 1,
    minWidth: 180,
  },
  {
    field: 'description',
    headerName: 'Description',
    flex: 2,
    minWidth: 250,
  },
  {
    field: 'scope',
    headerName: 'Scope',
    width: 120,
  },
  {
    field: 'recipients',
    headerName: 'Recipients',
    flex: 1,
    minWidth: 180,
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 80,
    sortable: false,
    filterable: false,
    disableColumnMenu: true,
    align: 'center',
    headerAlign: 'center',
    renderCell: (params: GridRenderCellParams<AlertRule>) => (
      <ActionsCell id={params.row.id} />
    ),
  },
];

export default function AlertingRulesGrid() {
  const [search, setSearch] = useState('');
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });

  const filtered = rules.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.recipients.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        elevation={1}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: 2,
          gap: 2,
        }}
      >
        {/* Toolbar */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            placeholder="Search..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flex: 1 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button variant="contained" startIcon={<AddRoundedIcon />} sx={{ textTransform: 'none' }}>
            Add rule
          </Button>
        </Box>

        {/* DataGrid */}
        <DataGrid
          rows={filtered}
          columns={columns}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#f5f5f5',
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 600,
              fontSize: 14,
            },
            '& .MuiDataGrid-cell': {
              fontSize: 14,
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        />
      </Paper>
    </Box>
  );
}
