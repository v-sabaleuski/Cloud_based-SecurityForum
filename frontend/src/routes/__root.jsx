import { useState, useMemo, useEffect, createContext } from 'react'
import { Outlet, RootRoute } from '@tanstack/react-router'
import { ThemeProvider, CssBaseline, Box, useMediaQuery } from '@mui/material'
import getTheme from '../theme'
import Header from '../components/Header/index.jsx'
import { AuthProvider } from '../context/AuthContext'

// Create context for theme mode
// This allows for global changin of the theme basing on triggers rather than relying on onClick prop
export const ThemeModeContext = createContext({
  mode: 'dark',
  toggleMode: () => {},
});

const RootComponent = () => {
  // === Theme Controls ===
  // Detect system preference
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem('themeMode');
    // Check for localStorage persistance
    if (savedMode) return savedMode;
    return prefersDarkMode ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === 'dark' ? 'light' : 'dark'));
  };
  // === End Theme Controls ===
        
  return (
    <AuthProvider>
      <ThemeModeContext.Provider value={{ mode, toggleMode }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
            }}
          >
            <Header />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                paddingBottom: { xs: 7, sm: 0 }, // Space for mobile bottom nav
                overflow: 'auto',
              }}
            >
              <Outlet />
            </Box>
          </Box>
        </ThemeProvider>
      </ThemeModeContext.Provider>
    </AuthProvider>
  );
};

export const rootRoute = new RootRoute({
  component: RootComponent,
})
