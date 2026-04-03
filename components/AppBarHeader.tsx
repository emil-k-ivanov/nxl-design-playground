'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';

interface BreadcrumbItem {
  icon?: React.ReactNode;
  label: string;
}

interface AppBarHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  organization?: string;
}

export default function AppBarHeader({
  breadcrumbs,
  organization = 'Wolff Tech',
}: AppBarHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'white',
        borderBottom: '2px solid',
        borderColor: 'divider',
        flexShrink: 0,
        width: '100%',
      }}
    >
      {/* Collapse button */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: 2,
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        <IconButton size="small" sx={{ p: 0 }}>
          <ChevronLeftRoundedIcon />
        </IconButton>
      </Box>

      {/* Breadcrumbs */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          minHeight: 56,
        }}
      >
        {breadcrumbs.map((item, index) => (
          <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {index > 0 && (
              <ChevronRightRoundedIcon sx={{ fontSize: 20, color: 'text.primary' }} />
            )}
            {item.icon && (
              <Box sx={{ display: 'flex', color: 'text.primary' }}>{item.icon}</Box>
            )}
            <Typography
              variant="h3"
              sx={{ fontWeight: 600, fontSize: 20, lineHeight: '30px', whiteSpace: 'nowrap' }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Organization */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 2,
          borderLeft: '1px solid',
          borderColor: 'divider',
          alignSelf: 'stretch',
        }}
      >
        <Typography variant="body1" sx={{ color: 'text.primary', whiteSpace: 'nowrap' }}>
          My organization:
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            cursor: 'pointer',
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: 500, color: 'text.primary', whiteSpace: 'nowrap' }}
          >
            {organization}
          </Typography>
          <KeyboardArrowDownRoundedIcon sx={{ fontSize: 20 }} />
        </Box>
      </Box>

      {/* Profile */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: 2,
          borderLeft: '1px solid',
          borderColor: 'divider',
        }}
      >
        <IconButton size="small" sx={{ p: 0 }}>
          <AccountCircleRoundedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
