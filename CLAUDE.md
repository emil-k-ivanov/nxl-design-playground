# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack, default)
npm run build    # Build for production (Turbopack, default)
npm run start    # Start production server
npm run lint     # Run ESLint
```

To use Webpack instead of Turbopack: `next dev --webpack` / `next build --webpack`.

## Stack

- **Next.js 16.2** — App Router, React 19.2, TypeScript
- **Tailwind CSS v4** — configured via `@import "tailwindcss"` in `globals.css`, uses `@theme inline` for CSS variable tokens
- **MUI v7** (`@mui/material`) with `@emotion/react` + `@emotion/styled` — requires a client-side registry wrapper for SSR; note that `emotion` standalone (without MUI) does not yet fully support the App Router
- **Path alias**: `@/*` maps to the repo root

## Next.js 16 Breaking Changes

Read `node_modules/next/dist/docs/` before writing code. Key changes from v15:

- **Async Request APIs** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` are now fully async (synchronous access removed). Always `await` them.
- **`next build` no longer runs lint** — lint must be run explicitly via `npm run lint`.
- **Turbopack is default** — `experimental.turbopack` config moved to top-level `turbopack` in `next.config.ts`.
- **Sass tilde imports** (`~pkg`) not supported by Turbopack — use bare `pkg` imports instead.
- `revalidateTag` accepts an optional `cacheLife` profile as a second argument.

## Architecture

```
app/
  layout.tsx          # Root layout — Roboto font, ThemeRegistry wrapper
  page.tsx            # Home page
  globals.css         # Tailwind import + CSS custom properties for light/dark theme
components/
  ThemeRegistry.tsx   # Emotion SSR cache + MUI ThemeProvider + CssBaseline (Client Component)
lib/
  theme.ts            # MUI theme — NXLog palette, typography, component overrides
public/               # Static assets
next.config.ts        # Minimal config
```

Components should be Server Components by default; add `'use client'` only when needed. MUI components require `'use client'` and the Emotion SSR registry is already set up globally via `ThemeRegistry`.

## NXLog Design System

**Figma source:** `https://www.figma.com/design/cUln6GJvCjnKh7k6shJaeF/NXLog-Platform-Components?node-id=61-172`

### Using the theme

Import from `@/lib/theme` if you need direct token access. For components, use MUI's `sx` prop, `styled()`, or `useTheme()` — all will reference the NXLog tokens automatically.

```tsx
// Prefer MUI components with theme-aware props
<Button variant="contained" color="primary">Save</Button>
<Chip label="Error" color="error" />

// Use sx for one-off overrides
<Box sx={{ color: 'text.primary', typography: 'body2' }} />
```

### Palette (from Figma)

Light mode is the default; `darkTheme` is exported from `@/lib/theme` for dark-mode support.

| Token | Light | Dark |
|---|---|---|
| `primary.main` | `#0081c1` (nxBlue/500) | `#33a6d6` (nxBlue/400) |
| `secondary.main` | `#092f56` (nxDarkBlue/500) | `#336a9f` (nxDarkBlue/400) |
| `error.main` | `#d32f2f` (red/700) | `#f44336` (red/500) |
| `warning.main` | `#ef6c00` (orange/800) | `#ffa726` (orange/400) |
| `info.main` | `#0288d1` (lightBlue/700) | `#29b6f6` (lightBlue/400) |
| `success.main` | `#2e7d32` (green/800) | `#66bb6a` (green/400) |
| `background.default` | `#ecf2f6` | `#121212` |
| `background.paper` | `#ffffff` | `#121212` |
| `text.primary` | `rgba(0,0,0,0.87)` | `rgba(255,255,255,0.87)` |

### Custom NXLog color swatches

Import from `@/lib/theme` for direct access:

```tsx
import { nxBlue, nxDarkBlue, neutral } from '@/lib/theme';
```

- **nxBlue** — primary brand blue (50–900, A100–A700)
- **nxDarkBlue** — secondary dark navy (50–900, A100–A700)
- **neutral** — grey-blue neutral scale (50–900, A100–A700)

### Typography (from Figma)

Font family: **Roboto** (loaded via `next/font/google`, CSS var `--font-roboto`).

| Figma name | MUI variant | Size | Weight | Line height |
|---|---|---|---|---|
| h1 | `h1` | 32px | 600 | 48px |
| h2 | `h2` | 24px | 600 | 36px |
| h3 | `h3` | 20px | 500 | 30px |
| h4 | `h4` | 18px | 500 | 28px |
| h5 | `h5` | 16px | 500 | 24px |
| h6 | `h6` | 14px | 600 | 22px |
| subtitle1 | `subtitle1` | 16px | 500 | 24px |
| subtitle2 | `subtitle2` | 14px | 500 | 22px |
| body1 | `body1` | 16px | 400 | 24px |
| body2 | `body2` | 14px | 400 | 22px |
| caption | `caption` | 12px | 400 | 16px |
| overline | `overline` | 12px | 600 | 16px |
| button/small | `button` + `size="small"` | 13px | 600 | 20px |
| button/medium | `button` | 14px | 600 | 20px |
| button/large | `button` + `size="large"` | 15px | 600 | 20px |

The Figma design uses **body1/body2 bold/semibold/medium** variants (weight 500–700 on the base body sizes). These have no dedicated MUI variant — apply them via `sx={{ fontWeight: 500 }}` or `styled`.

### Component typography overrides (from Figma)

The theme includes MUI component `styleOverrides` that match Figma's component-specific text styles. These are applied automatically — no manual styling needed.

| Figma style | MUI override | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|---|
| `input/label` | `MuiInputLabel` | 12px | 400 | 12px | 0.15px |
| `input/value` | `MuiInputBase` | 16px | 400 | 24px | 0.15px |
| `input/helper` | `MuiFormHelperText` | 12px | 400 | 16px | 0 |
| `chip/label` | `MuiChip` | 13px | 400 | 18px | 0.16px |
| `menu/itemDefault` | `MuiMenuItem` | 16px | 400 | 24px | 0.15px |
| `menu/itemDense` | `MuiMenuItem` (dense) | 14px | 400 | 24px | 0.15px |
| `nav/section title` | `MuiListSubheader` | 12px | 600 | 16px | 0.96px |
| `nav/primary` | `MuiListItemText` (primary) | 14px | 500 | 20px | 0 |
| `nav/secondary` | `MuiListItemText` (secondary) | 14px | 400 | 20px | 0 |
| `alert/title` | `MuiAlertTitle` | 16px | 400 | 24px | 0.15px |
| `alert/description` | `MuiAlert` (message) | 14px | 400 | 20px | 0.15px |
| `badge/label` | `MuiBadge` | 12px | 500 | 20px | 0.14px |
| `tooltip/label` | `MuiTooltip` | 12px | 500 | 14px | 0 |
| `table/header` | `MuiTableCell` (head) | 14px | 500 | 24px | 0.17px |
| `avatar/initialsLg` | `MuiAvatar` (default) | 20px | 400 | 20px | 0.14px |

Note: Tooltip uses **Inter** font (not Roboto) per the Figma spec. Avatar Sm/Md sizes must be set per-instance via `sx`.

### MUI components documented in Figma

These are all standard MUI components used as-is (no custom wrappers needed unless adding app-specific logic):

`Button`, `Chip` (as `<StatusChip>`), `Switch`, `Checkbox`, `TextField`, `Select`, `Slider`, `Avatar`, `Badge`, `Tooltip`, `Menu` / `MenuList`, `Tabs`, `Breadcrumbs`, `Pagination`, `Alert`, `Stepper`, `Accordion`, `DataGrid` (`@mui/x-data-grid`)
