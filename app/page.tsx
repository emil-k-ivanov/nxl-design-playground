'use client';

import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import Sidebar from '@/components/Sidebar';
import AppBarHeader from '@/components/AppBarHeader';
import AlertingRulesGrid from '@/components/AlertingRulesGrid';
import { useState } from 'react';

export default function SettingsAlertingPage() {
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100%' }}>
      <Sidebar activeItem="Settings" />

      {/* Content area */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          height: '100%',
          backgroundColor: '#ecf2f6',
        }}
      >
        <AppBarHeader
          breadcrumbs={[
            { icon: <SettingsRoundedIcon />, label: 'Settings' },
            { label: 'Alerting' },
          ]}
        />

        {/* Tab bar */}
        <Box
          sx={{
            backgroundColor: 'white',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Tabs
            value={tabIndex}
            onChange={(_, v) => setTabIndex(v)}
            sx={{
              minHeight: 42,
              '& .MuiTab-root': {
                minHeight: 42,
                textTransform: 'none',
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: '0.14px',
                lineHeight: '20px',
                px: 2,
              },
            }}
          >
            <Tab label="Rules" />
            <Tab label="Recipients" />
          </Tabs>
        </Box>

        {/* Body */}
        <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          {tabIndex === 0 && <AlertingRulesGrid />}
        </Box>
      </Box>
    </Box>
  );
}
