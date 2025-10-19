import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#FF8C32',      // --color-primary
      light: '#FFA559',     // --color-primary-accent
      dark: '#CC6E28',      // darker variant of primary
      contrastText: mode === 'dark' ? '#EAEAEA' : '#FFFFFF',
    },
    secondary: {
      main: '#00ADB5',      // --color-accent
      contrastText: mode === 'dark' ? '#EAEAEA' : '#FFFFFF',
    },
    success: {
      main: '#4ECCA3',      // --color-success
    },
    error: {
      main: '#E84545',      // --color-error
    },
    background: {
      default: mode === 'dark' ? '#121212' : '#F5F5F5',
      paper: mode === 'dark' ? '#1E1E1E' : '#FFFFFF',
      gradientTarget: mode === 'dark' ? '#2e2e2e' : '#FFFFFF',
    },
    text: {
      primary: mode === 'dark' ? '#EAEAEA' : '#212121',
      secondary: mode === 'dark' ? '#A0A0A0' : '#666666',
      disabled: mode === 'dark' ? '#666666' : '#9E9E9E',
    },
    divider: mode === 'dark' ? '#3A3A3A' : '#E0E0E0',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Avenir", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1.1rem' },
  },
  shape: {
    borderRadius: 8,
  }
});

export default getTheme;
