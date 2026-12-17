import { createTheme } from '@mui/material/styles';

// Shared brand tokens
const lime = '#c6ff3d';
const limeDim = '#8fc42a';
const coral = '#ff5b72';
const cyan = '#3ddbff';

export function getTheme(mode) {
  const isDark = mode === 'dark'

  return createTheme({
    palette: {
      mode,
      primary: { main: lime, dark: limeDim, contrastText: '#0b0e11' },
      secondary: { main: coral, contrastText: '#14060a' },
      info: { main: cyan },
      background: {
        default: isDark ? '#0b0e11' : '#f4f6f5',
        paper: isDark ? '#171c22' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f2f4f3' : '#10151a',
        secondary: isDark ? '#9aa5b1' : '#4c5762',
      },
      divider: isDark ? '#262d36' : '#dde3e0',
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: "'Inter', system-ui, sans-serif",
      h1: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 700, letterSpacing: '-0.02em' },
      h2: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600, letterSpacing: '-0.02em' },
      h4: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600, letterSpacing: '-0.02em' },
      h5: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600 },
      h6: { fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600 },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          '@import': "url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap')",
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? 'rgba(23,28,34,0.75)' : 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(16px)',
            color: isDark ? '#f2f4f3' : '#10151a',
            boxShadow: 'none',
            borderBottom: `1px solid ${isDark ? '#262d36' : '#dde3e0'}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 999, paddingLeft: 20, paddingRight: 20 },
          containedPrimary: {
            backgroundImage: `linear-gradient(90deg, ${lime}, ${cyan})`,
            color: '#0b0e11',
            '&:hover': { backgroundImage: `linear-gradient(90deg, ${limeDim}, ${cyan})` },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 600, textTransform: 'capitalize' },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${isDark ? '#262d36' : '#dde3e0'}`,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          },
        },
      },
    },
  })
}

export const brand = { lime, limeDim, coral, cyan }