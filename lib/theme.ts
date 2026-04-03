import { createTheme } from '@mui/material/styles';

// ─── NXLog Custom Color Swatches (Figma: material/colors) ───────────────
// These are NXLog-specific palettes that extend the standard Material Design
// grey/red/blue/etc. swatches. Import them directly when you need raw swatch
// values outside the MUI palette (e.g. illustrations, data-viz, custom components).

export const nxBlue = {
  50: '#e5f4fa',
  100: '#cce9f5',
  200: '#99d3eb',
  300: '#66bce0',
  400: '#33a6d6',
  500: '#0081c1',
  600: '#006aa1',
  700: '#005381',
  800: '#003c61',
  900: '#002640',
  A100: '#82b1ff',
  A200: '#448aff',
  A400: '#2979ff',
  A700: '#2962ff',
} as const;

export const nxDarkBlue = {
  50: '#e6ecf3',
  100: '#ccd9e7',
  200: '#99b4cf',
  300: '#668fb7',
  400: '#336a9f',
  500: '#092f56',
  600: '#072446',
  700: '#051b35',
  800: '#031224',
  900: '#020a14',
  A100: '#82b1ff',
  A200: '#448aff',
  A400: '#2979ff',
  A700: '#2962ff',
} as const;

export const neutral = {
  50: '#f5f7f9',
  100: '#e6ebf0',
  200: '#ccd4dc',
  300: '#b5c0cc',
  400: '#9eacba',
  500: '#8195a9',
  600: '#6a7d8c',
  700: '#535f69',
  800: '#3c434a',
  900: '#262a2e',
  A100: '#82b1ff',
  A200: '#448aff',
  A400: '#2979ff',
  A700: '#2962ff',
} as const;

// ─── Shared typography ──────────────────────────────────────────────────
// From Figma: typography collection + text styles (node 61:172)
// Font weights: Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700

const typography = {
  fontFamily: 'var(--font-roboto, "Roboto", sans-serif)',

  h1: {
    fontWeight: 600,
    fontSize: '2rem',        // 32 px
    lineHeight: 1.5,          // 48 px
    letterSpacing: '-0.32px',
  },
  h2: {
    fontWeight: 600,
    fontSize: '1.5rem',      // 24 px
    lineHeight: 1.5,          // 36 px
    letterSpacing: '-0.12px',
  },
  h3: {
    fontWeight: 500,
    fontSize: '1.25rem',     // 20 px
    lineHeight: 1.5,          // 30 px
    letterSpacing: '0',
  },
  h4: {
    fontWeight: 500,
    fontSize: '1.125rem',    // 18 px
    lineHeight: '1.75rem',    // 28 px
    letterSpacing: '0',
  },
  h5: {
    fontWeight: 500,
    fontSize: '1rem',        // 16 px
    lineHeight: 1.5,          // 24 px
    letterSpacing: '0',
  },
  h6: {
    fontWeight: 600,
    fontSize: '0.875rem',    // 14 px
    lineHeight: '1.375rem',   // 22 px
    letterSpacing: '0',
  },
  subtitle1: {
    fontWeight: 500,
    fontSize: '1rem',        // 16 px
    lineHeight: 1.5,          // 24 px
    letterSpacing: '0',
  },
  subtitle2: {
    fontWeight: 500,
    fontSize: '0.875rem',    // 14 px
    lineHeight: '1.375rem',   // 22 px
    letterSpacing: '0',
  },
  body1: {
    fontWeight: 400,
    fontSize: '1rem',        // 16 px
    lineHeight: 1.5,          // 24 px
    letterSpacing: '0',
  },
  body2: {
    fontWeight: 400,
    fontSize: '0.875rem',    // 14 px
    lineHeight: '1.375rem',   // 22 px
    letterSpacing: '0',
  },
  caption: {
    fontWeight: 400,
    fontSize: '0.75rem',     // 12 px
    lineHeight: '1rem',       // 16 px
    letterSpacing: '0.12px',
  },
  overline: {
    fontWeight: 600,
    fontSize: '0.75rem',     // 12 px
    lineHeight: '1rem',       // 16 px
    letterSpacing: '0.96px',
    textTransform: 'uppercase' as const,
  },
  button: {
    fontWeight: 600,
    fontSize: '0.875rem',    // 14 px
    lineHeight: '1.25rem',    // 20 px
    letterSpacing: '0.14px',
  },
} as const;

// ─── Shared component overrides ─────────────────────────────────────────
// Typography overrides from Figma text styles (node 61:173)

const components: NonNullable<Parameters<typeof createTheme>[0]>['components'] = {
  MuiButton: {
    styleOverrides: {
      sizeSmall: {
        fontSize: '0.8125rem',   // 13 px
        letterSpacing: '0.14px',
      },
      sizeLarge: {
        fontSize: '0.9375rem',   // 15 px
        letterSpacing: '0.14px',
      },
    },
  },

  MuiInputLabel: {
    styleOverrides: {
      root: { letterSpacing: '0.15px' },
    },
  },

  MuiInputBase: {
    styleOverrides: {
      input: { letterSpacing: '0.15px' },
    },
  },

  MuiFormHelperText: {
    styleOverrides: {
      root: {
        fontSize: '0.75rem',
        fontWeight: 400,
        lineHeight: '1rem',
        letterSpacing: 0,
      },
    },
  },

  MuiChip: {
    styleOverrides: {
      label: {
        fontSize: '0.8125rem',
        fontWeight: 400,
        lineHeight: '1.125rem',
        letterSpacing: '0.16px',
      },
    },
  },

  MuiMenuItem: {
    styleOverrides: {
      root: {
        fontSize: '1rem',
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: '0.15px',
      },
      dense: { fontSize: '0.875rem' },
    },
  },

  MuiListSubheader: {
    styleOverrides: {
      root: {
        fontSize: '0.75rem',
        fontWeight: 600,
        lineHeight: '1rem',
        letterSpacing: '0.96px',
        textTransform: 'uppercase' as const,
      },
    },
  },

  MuiListItemText: {
    styleOverrides: {
      primary: {
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: '1.25rem',
      },
      secondary: {
        fontSize: '0.875rem',
        fontWeight: 400,
        lineHeight: '1.25rem',
      },
    },
  },

  MuiAlertTitle: {
    styleOverrides: {
      root: {
        fontSize: '1rem',
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: '0.15px',
      },
    },
  },

  MuiAlert: {
    styleOverrides: {
      message: {
        fontSize: '0.875rem',
        fontWeight: 400,
        lineHeight: '1.25rem',
        letterSpacing: '0.15px',
      },
    },
  },

  MuiBadge: {
    styleOverrides: {
      badge: {
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: '1.25rem',
        letterSpacing: '0.14px',
      },
    },
  },

  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        fontFamily: '"Inter", sans-serif',
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: '0.875rem',
        letterSpacing: 0,
      },
    },
  },

  MuiTableCell: {
    styleOverrides: {
      head: {
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: '1.5rem',
        letterSpacing: '0.17px',
      },
    },
  },

  MuiAvatar: {
    styleOverrides: {
      root: {
        fontSize: '1.25rem',
        fontWeight: 400,
        lineHeight: '1.25rem',
        letterSpacing: '0.14px',
      },
    },
  },
};

// ─── Light theme (default) ──────────────────────────────────────────────
// Figma: palette collection → Light mode

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: nxBlue[500],          // #0081c1
      light: nxBlue[400],         // #33a6d6
      dark: nxBlue[700],          // #005381
      contrastText: '#ffffff',
    },
    secondary: {
      main: nxDarkBlue[500],      // #092f56
      light: nxDarkBlue[400],     // #336a9f
      dark: nxDarkBlue[700],      // #051b35
      contrastText: '#ffffff',
    },
    error: {
      main: '#d32f2f',            // red/700
      light: '#ef5350',           // red/400
      dark: '#c62828',            // red/800
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ef6c00',            // orange/800
      light: '#ff9800',           // orange/500
      dark: '#e65100',            // orange/900
      contrastText: '#ffffff',
    },
    info: {
      main: '#0288d1',            // lightBlue/700
      light: '#03a9f4',           // lightBlue/500
      dark: '#01579b',            // lightBlue/900
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32',            // green/800
      light: '#4caf50',           // green/500
      dark: '#1b5e20',            // green/900
      contrastText: '#ffffff',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
    action: {
      active: 'rgba(0, 0, 0, 0.56)',
      hover: 'rgba(0, 0, 0, 0.04)',
      selected: 'rgba(0, 0, 0, 0.08)',
      disabled: 'rgba(0, 0, 0, 0.38)',
      disabledBackground: 'rgba(0, 0, 0, 0.12)',
      focus: 'rgba(0, 0, 0, 0.12)',
    },
    background: {
      default: '#ecf2f6',         // blue-grey tinted surface
      paper: '#ffffff',
    },
  },

  typography,

  spacing: 8,

  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },

  shape: { borderRadius: 4 },

  components,
});

export default theme;

// ─── Dark theme ─────────────────────────────────────────────────────────
// Figma: palette collection → Dark mode
// Use this when adding dark mode support to your app.

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: nxBlue[400],          // #33a6d6
      light: nxBlue[300],         // #66bce0
      dark: nxBlue[500],          // #0081c1
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    secondary: {
      main: nxDarkBlue[400],      // #336a9f
      light: nxDarkBlue[500],     // #092f56
      dark: nxDarkBlue[300],      // #668fb7
      contrastText: '#ffffff',
    },
    error: {
      main: '#f44336',            // red/500
      light: '#e57373',           // red/300
      dark: '#d32f2f',            // red/700
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ffa726',            // orange/400
      light: '#ffb74d',           // orange/300
      dark: '#f57c00',            // orange/700
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    info: {
      main: '#29b6f6',            // lightBlue/400
      light: '#4fc3f7',           // lightBlue/300
      dark: '#0288d1',            // lightBlue/700
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    success: {
      main: '#66bb6a',            // green/400
      light: '#81c784',           // green/300
      dark: '#388e3c',            // green/700
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    text: {
      primary: 'rgba(255, 255, 255, 0.87)',
      secondary: 'rgba(255, 255, 255, 0.6)',
      disabled: 'rgba(255, 255, 255, 0.38)',
    },
    action: {
      active: 'rgba(255, 255, 255, 0.56)',
      hover: 'rgba(255, 255, 255, 0.08)',
      selected: 'rgba(255, 255, 255, 0.16)',
      disabled: 'rgba(255, 255, 255, 0.38)',
      disabledBackground: 'rgba(255, 255, 255, 0.12)',
      focus: 'rgba(255, 255, 255, 0.12)',
    },
    background: {
      default: '#121212',
      paper: '#121212',
    },
  },

  typography,

  spacing: 8,

  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },

  shape: { borderRadius: 4 },

  components,
});
