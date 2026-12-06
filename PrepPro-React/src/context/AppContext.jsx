import React, { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

function readStoredTheme() {
  try { return window.localStorage.getItem('preppro_theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(readStoredTheme);
  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    try { window.localStorage.setItem('preppro_theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);
  return <AppContext.Provider value={{ theme, setTheme }}>{children}</AppContext.Provider>;
}

export function usePrepPro() {
  const context = useContext(AppContext);
  if (!context) throw new Error('usePrepPro must be used within AppProvider');
  return context;
}
