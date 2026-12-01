import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // themeMode: 'fluenta' | 'ember'
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('app_theme_mode') || 'fluenta';
  });

  // fluentaTheme: 'light' | 'dark'
  const [fluentaTheme, setFluentaTheme] = useState(() => {
    return localStorage.getItem('app_fluenta_theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('app_theme_mode', themeMode);
    const root = document.documentElement;
    
    if (themeMode === 'ember') {
      root.classList.add('dark');
      root.classList.add('theme-ember');
      root.classList.remove('theme-fluenta');
    } else {
      root.classList.remove('theme-ember');
      root.classList.add('theme-fluenta');
      if (fluentaTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [themeMode, fluentaTheme]);

  const toggleFluentaDark = () => {
    setFluentaTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('app_fluenta_theme', next);
      return next;
    });
  };

  const isDark = themeMode === 'ember' || (themeMode === 'fluenta' && fluentaTheme === 'dark');

  return (
    <ThemeContext.Provider value={{
      themeMode,
      setThemeMode,
      fluentaTheme,
      toggleFluentaDark,
      isDark
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
