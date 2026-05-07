// src/theme/muiTheme.js
import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#1D9E75',
      dark: '#0f6e56',
      light: '#5DCAA5',
    },
    secondary: {
      main: '#185FA5',
    },
    background: {
      default: mode === 'dark' ? '#131312' : '#f8f7f4',
      paper:   mode === 'dark' ? '#1e1e1c' : '#ffffff',
    },
  },
  typography: {
    fontFamily: '"system-ui", sans-serif',
    h1: { fontFamily: '"Georgia", serif' },
    h2: { fontFamily: '"Georgia", serif' },
    h3: { fontFamily: '"Georgia", serif' },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 500 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
});