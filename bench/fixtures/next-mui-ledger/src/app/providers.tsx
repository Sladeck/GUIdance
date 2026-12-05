'use client';

import { createContext, useState } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/theme/theme';
import darkTheme from '@/theme/darkTheme';

export const DarkModeContext = createContext({ dark: false, toggle: () => {} });

export default function Providers({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  return (
    <AppRouterCacheProvider>
      <DarkModeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
        <ThemeProvider theme={dark ? darkTheme : theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </DarkModeContext.Provider>
    </AppRouterCacheProvider>
  );
}
