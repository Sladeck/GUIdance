import { createTheme } from '@mui/material/styles';
import { PAGE_BG } from '@/styles/colors';

// Main theme. darkTheme.ts is a copy for the dark toggle.
const theme = createTheme({
  spacing: 4,
  palette: {
    mode: 'light',
    primary: { main: '#2a7de1' },
    secondary: { main: '#ff7043' },
    error: { main: '#f44336' },
    success: { main: '#4caf50', contrastText: '#ffffff' },
    background: { default: PAGE_BG, paper: '#ffffff' },
    text: { primary: '#212121', secondary: '#9e9e9e' },
    divider: '#f0f0f0',
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: 'Inter, Roboto, Arial, sans-serif',
    fontSize: 13,
    h1: { fontSize: 44, fontWeight: 300 },
    h4: { fontSize: '1.65rem', fontWeight: 600 },
    body1: { fontSize: '15px', lineHeight: 1.3 },
    body2: { fontSize: '13px' },
    caption: { fontSize: '11px', fontWeight: 300 },
    button: { fontWeight: 600 },
  },
  transitions: {
    duration: { standard: 450, enteringScreen: 375, leavingScreen: 325 },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          borderRadius: 20,
          boxShadow: 'none',
          letterSpacing: '0.12em',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { padding: 2 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: '#e0e0e0' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 10, boxShadow: '0 10px 40px rgba(0,0,0,0.25)' },
      },
    },
    MuiTooltip: {
      defaultProps: { enterDelay: 600 },
    },
  },
});

export default theme;
