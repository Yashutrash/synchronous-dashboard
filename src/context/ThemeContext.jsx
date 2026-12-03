import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const themeMode = 'fluenta';

  // fluentaTheme: 'light' | 'dark'
  const [fluentaTheme, setFluentaTheme] = useState(() => {
    return localStorage.getItem('app_fluenta_theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('app_theme_mode', 'fluenta');
    const root = document.documentElement;
    root.classList.remove('theme-ember');
    root.classList.add('theme-fluenta');
    if (fluentaTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [fluentaTheme]);

  const toggleFluentaDark = () => {
    setFluentaTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('app_fluenta_theme', next);
      return next;
    });
  };

  const isDark = fluentaTheme === 'dark';

  return (
    <ThemeContext.Provider value={{
      themeMode,
      setThemeMode: () => {},
      fluentaTheme,
      toggleFluentaDark,
      isDark
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
