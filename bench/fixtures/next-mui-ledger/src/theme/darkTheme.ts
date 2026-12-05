import { createTheme } from '@mui/material/styles';

// TODO: merge with theme.ts
const darkTheme = createTheme({
  spacing: 8,
  palette: {
    mode: 'dark',
    primary: { main: '#2a7de1' },
    secondary: { main: '#ff7043' },
    background: { default: '#000000', paper: '#121212' },
    text: { primary: '#ffffff', secondary: '#757575' },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Inter, Roboto, Arial, sans-serif',
    fontSize: 13,
    body1: { fontSize: '15px' },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'uppercase', borderRadius: 20 },
      },
    },
  },
});

export default darkTheme;
