'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'cloud' | 'octopus';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function AppThemeProvider({ 
  children,
  defaultTheme = 'cloud' as Theme,
  storageKey = 'cloudcurio-theme-preference',
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    // Get saved theme preference or use default
    const storedTheme = localStorage.getItem(storageKey) as Theme | null;
    const initialTheme = storedTheme || defaultTheme;
    
    setThemeState(initialTheme);
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', initialTheme);
    document.documentElement.classList.remove('theme-cloud', 'theme-octopus');
    document.documentElement.classList.add(`theme-${initialTheme}`);
  }, [defaultTheme, storageKey]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem(storageKey, newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    document.documentElement.classList.remove('theme-cloud', 'theme-octopus');
    document.documentElement.classList.add(`theme-${newTheme}`);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'cloud' ? 'octopus' : 'cloud';
    setTheme(newTheme);
  };

  const value = {
    theme,
    setTheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return context;
}