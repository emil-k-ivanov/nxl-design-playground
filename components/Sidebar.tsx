'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded';
import SwapCallsRoundedIcon from '@mui/icons-material/SwapCallsRounded';
import PieChartRoundedIcon from '@mui/icons-material/PieChartRounded';
import SourceRoundedIcon from '@mui/icons-material/SourceRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import SupportRoundedIcon from '@mui/icons-material/SupportRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

const SIDEBAR_BG = '#092f56';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function NavItem({ icon, label, active }: NavItemProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 1,
        borderRadius: '8px',
        cursor: 'pointer',
        backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent',
        '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)' },
      }}
    >
      <Box sx={{ color: 'white', display: 'flex' }}>{icon}</Box>
      <Typography variant="body2" sx={{ color: 'white', fontWeight: 500, lineHeight: '20px' }}>
        {label}
      </Typography>
    </Box>
  );
}

interface SidebarLinkProps {
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}

function SidebarLink({ icon, label, external }: SidebarLinkProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        py: 0.5,
        cursor: 'pointer',
        '&:hover': { opacity: 0.8 },
      }}
    >
      <Box sx={{ color: 'white', display: 'flex' }}>{icon}</Box>
      <Typography variant="body2" sx={{ color: 'white', flex: 1, lineHeight: '20px' }}>
        {label}
      </Typography>
      {external && <OpenInNewRoundedIcon sx={{ color: 'white', fontSize: 24 }} />}
    </Box>
  );
}

interface SubscriptionIndicatorProps {
  name: string;
  status: string;
  expiresLabel: string;
  expiresValue: string;
  progress: number;
}

function SubscriptionIndicator({
  name,
  status,
  expiresLabel,
  expiresValue,
  progress,
}: SubscriptionIndicatorProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, width: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="subtitle2" sx={{ color: 'white', flex: 1 }}>
          {name}
        </Typography>
        <Chip label={status} color="success" size="small" />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ color: 'white', flex: 1 }}>
            {expiresLabel}
          </Typography>
          <Typography variant="body2" sx={{ color: 'white', textAlign: 'right' }}>
            {expiresValue}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: '#cfd8dc',
            '& .MuiLinearProgress-bar': {
              borderRadius: 4,
              backgroundColor: '#4caf50',
            },
          }}
        />
        <Box sx={{ pt: 0.5 }}>
          <Button variant="contained" size="small" sx={{ textTransform: 'none' }}>
            Get an upgrade quote
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

const navItems = [
  { icon: <DashboardRoundedIcon />, label: 'Overview' },
  { icon: <MonitorHeartRoundedIcon />, label: 'Agents' },
  { icon: <SwapCallsRoundedIcon />, label: 'Log flow' },
  { icon: <PieChartRoundedIcon />, label: 'Dashboards' },
  { icon: <SourceRoundedIcon />, label: 'Logs' },
  { icon: <SettingsRoundedIcon />, label: 'Settings' },
];

interface SidebarProps {
  activeItem?: string;
}

export default function Sidebar({ activeItem = 'Settings' }: SidebarProps) {
  return (
    <Box
      sx={{
        width: 300,
        height: '100%',
        backgroundColor: SIDEBAR_BG,
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      {/* Header / Logo */}
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: 126,
            height: 38,
          }}
        >
          {/* Symbol */}
          <Box
            component="img"
            src="/nxlog-symbol.svg"
            alt="NXLog"
            sx={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: '30.16%', // 100% - 69.84%
              height: 'auto',
              aspectRatio: '37.916 / 38.007',
            }}
          />
          {/* Wordmark */}
          <Box
            component="img"
            src="/nxlog-wordmark.svg"
            alt="NXLog"
            sx={{
              position: 'absolute',
              left: '32.54%',
              right: 0,
              top: 'calc(50% + 3px)',
              transform: 'translateY(-50%)',
              height: 'auto',
              aspectRatio: '85.167 / 22.007',
            }}
          />
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, px: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={item.label === activeItem}
          />
        ))}
      </Box>

      {/* Footer */}
      <Box sx={{ px: 2, py: '10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <SubscriptionIndicator
          name="NXLog On-Premise Premium"
          status="Active"
          expiresLabel="Expires in"
          expiresValue="365 days (01/12/2026)"
          progress={100}
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <SidebarLink icon={<DownloadRoundedIcon />} label="Product download" />
          <SidebarLink icon={<DescriptionRoundedIcon />} label="Documentation" external />
          <SidebarLink icon={<SupportRoundedIcon />} label="Support" external />
        </Box>
      </Box>
    </Box>
  );
}
