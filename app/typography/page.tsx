'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

type TypographyVariant =
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'subtitle1' | 'subtitle2'
  | 'body1' | 'body2'
  | 'caption' | 'button' | 'overline';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

interface StyleDef {
  label: string;
  preview: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: string;
  letterSpacing: string;
  fontFamily?: string;
  textTransform?: string;
}

function StyleRow({ s }: { s: StyleDef }) {
  return (
    <Box>
      <Typography
        sx={{
          fontFamily: s.fontFamily,
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          lineHeight: s.lineHeight,
          letterSpacing: s.letterSpacing,
          textTransform: s.textTransform as never,
          mb: 0.5,
        }}
      >
        {s.preview}
      </Typography>
      <Typography variant="caption" color="text.secondary" component="div">
        {s.label}
        {'  ·  '}
        {s.fontSize} / {s.fontWeight} / {s.lineHeight} / {s.letterSpacing}
        {s.fontFamily && s.fontFamily !== 'Roboto' ? `  ·  ${s.fontFamily}` : ''}
      </Typography>
    </Box>
  );
}

function ThemeVariantRow({
  variant,
  preview,
}: {
  variant: TypographyVariant;
  preview: string;
}) {
  const theme = useTheme();
  const t = theme.typography[variant];
  return (
    <StyleRow
      s={{
        label: variant,
        preview,
        fontSize: String(t.fontSize ?? '-'),
        fontWeight: Number(t.fontWeight ?? 400),
        lineHeight: String(t.lineHeight ?? '-'),
        letterSpacing: String(t.letterSpacing ?? '0'),
        textTransform: t.textTransform as string | undefined,
      }}
    />
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Typography variant="overline" color="text.secondary" sx={{ mb: 2.5, display: 'block' }}>
        {title}
      </Typography>
      <Stack spacing={3}>{children}</Stack>
    </Paper>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function TypographyPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 6 }}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          {/* Header */}
          <Box>
            <Typography variant="h4">Typography</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              All typography styles from the NXLog Figma design system, mapped to
              the MUI theme.
            </Typography>
          </Box>

          {/* ── Headings ─────────────────────────────────────────────── */}
          <Section title="Headings">
            <ThemeVariantRow variant="h1" preview="h1" />
            <StyleRow
              s={{
                label: 'h1 (App Bar)',
                preview: 'h1 (App Bar)',
                fontSize: '1.25rem',
                fontWeight: 600,
                lineHeight: '1.875rem',
                letterSpacing: '0',
              }}
            />
            <ThemeVariantRow variant="h2" preview="h2" />
            <ThemeVariantRow variant="h3" preview="h3" />
            <ThemeVariantRow variant="h4" preview="h4" />
            <ThemeVariantRow variant="h5" preview="h5" />
            <ThemeVariantRow variant="h6" preview="h6" />
          </Section>

          {/* ── Body ─────────────────────────────────────────────────── */}
          <Section title="Body">
            <ThemeVariantRow variant="body1" preview="body1" />
            <StyleRow
              s={{
                label: 'body1 medium',
                preview: 'body1 medium',
                fontSize: '1rem',
                fontWeight: 500,
                lineHeight: '1.5',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'body1 semibold',
                preview: 'body1 semibold',
                fontSize: '1rem',
                fontWeight: 600,
                lineHeight: '1.5',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'body1 bold',
                preview: 'body1 bold',
                fontSize: '1rem',
                fontWeight: 700,
                lineHeight: '1.5',
                letterSpacing: '0',
              }}
            />

            <Divider />

            <ThemeVariantRow variant="body2" preview="body2" />
            <StyleRow
              s={{
                label: 'body2 medium',
                preview: 'body2 medium',
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '1.375rem',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'body2 semibold',
                preview: 'body2 semibold',
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: '1.375rem',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'body2 bold',
                preview: 'body2 bold',
                fontSize: '0.875rem',
                fontWeight: 700,
                lineHeight: '1.375rem',
                letterSpacing: '0',
              }}
            />
          </Section>

          {/* ── Subtitle & Utility ───────────────────────────────────── */}
          <Section title="Subtitle & Utility">
            <ThemeVariantRow variant="subtitle1" preview="subtitle1" />
            <ThemeVariantRow variant="subtitle2" preview="subtitle2" />
            <ThemeVariantRow variant="overline" preview="overline" />
            <ThemeVariantRow variant="caption" preview="caption" />
          </Section>

          {/* ── Navigation ───────────────────────────────────────────── */}
          <Section title="Navigation">
            <StyleRow
              s={{
                label: 'nav/primary',
                preview: 'nav/primary',
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '1.25rem',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'nav/secondary',
                preview: 'nav/secondary',
                fontSize: '0.875rem',
                fontWeight: 400,
                lineHeight: '1.25rem',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'nav/section title',
                preview: 'nav/section title',
                fontSize: '0.75rem',
                fontWeight: 600,
                lineHeight: '1rem',
                letterSpacing: '0.96px',
                textTransform: 'uppercase',
              }}
            />
          </Section>

          {/* ── Buttons ──────────────────────────────────────────────── */}
          <Section title="Buttons">
            <StyleRow
              s={{
                label: 'button/large',
                preview: 'button/large',
                fontSize: '0.9375rem',
                fontWeight: 600,
                lineHeight: '1.25rem',
                letterSpacing: '0.14px',
              }}
            />
            <StyleRow
              s={{
                label: 'button/medium',
                preview: 'button/medium',
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: '1.25rem',
                letterSpacing: '0.14px',
              }}
            />
            <StyleRow
              s={{
                label: 'button/small',
                preview: 'button/small',
                fontSize: '0.8125rem',
                fontWeight: 600,
                lineHeight: '1.25rem',
                letterSpacing: '0.14px',
              }}
            />
          </Section>

          {/* ── Input ────────────────────────────────────────────────── */}
          <Section title="Input">
            <StyleRow
              s={{
                label: 'input/label',
                preview: 'input/label',
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '0.75rem',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'input/value',
                preview: 'input/value',
                fontSize: '1rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'input/helper',
                preview: 'input/helper',
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '1rem',
                letterSpacing: '0',
              }}
            />
          </Section>

          {/* ── Avatar ───────────────────────────────────────────────── */}
          <Section title="Avatar Initials">
            <StyleRow
              s={{
                label: 'avatar/initialsLg',
                preview: 'avatar/initialsLg',
                fontSize: '1.25rem',
                fontWeight: 400,
                lineHeight: '1.25rem',
                letterSpacing: '0.14px',
              }}
            />
            <StyleRow
              s={{
                label: 'avatar/initialsSm',
                preview: 'avatar/initialsSm',
                fontSize: '0.625rem',
                fontWeight: 400,
                lineHeight: '0.625rem',
                letterSpacing: '0',
              }}
            />
            <StyleRow
              s={{
                label: 'avatar/initialsMd',
                preview: 'avatar/initialsMd',
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '0.75rem',
                letterSpacing: '0',
              }}
            />
          </Section>

          {/* ── Component Typography ─────────────────────────────────── */}
          <Section title="Component Typography">
            <StyleRow
              s={{
                label: 'chip/label',
                preview: 'chip/label',
                fontSize: '0.8125rem',
                fontWeight: 400,
                lineHeight: '1.125rem',
                letterSpacing: '0.16px',
              }}
            />
            <StyleRow
              s={{
                label: 'menu/itemDefault',
                preview: 'menu/itemDefault',
                fontSize: '1rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'menu/itemDense',
                preview: 'menu/itemDense',
                fontSize: '0.875rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'alert/title',
                preview: 'alert/title',
                fontSize: '1rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'alert/description',
                preview: 'alert/description',
                fontSize: '0.875rem',
                fontWeight: 400,
                lineHeight: '1.25rem',
                letterSpacing: '0.15px',
              }}
            />
            <StyleRow
              s={{
                label: 'badge/label',
                preview: 'badge/label',
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '1.25rem',
                letterSpacing: '0.14px',
              }}
            />
            <StyleRow
              s={{
                label: 'tooltip/label',
                preview: 'tooltip/label',
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '0.875rem',
                letterSpacing: '0',
                fontFamily: '"Inter", sans-serif',
              }}
            />
            <StyleRow
              s={{
                label: 'table/header',
                preview: 'table/header',
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: '1.5rem',
                letterSpacing: '0.17px',
              }}
            />
          </Section>
        </Stack>
      </Container>
    </Box>
  );
}
