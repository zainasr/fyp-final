"use client";

import React, { createContext, useContext, useMemo, useState } from 'react';
import { availableThemes, defaultTheme } from '../config/defaultTheme';
import type { ThemeConfig } from '../types/styles';

type ThemeKey = keyof typeof availableThemes;

type ThemeContextValue = {
  theme: ThemeConfig;
  themeKey: ThemeKey;
  setThemeKey: (key: ThemeKey) => void;
  setCustomTheme: (theme: ThemeConfig) => void;
  hasCustomTheme: boolean;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>('default');
  const [customTheme, setCustomThemeState] = useState<ThemeConfig | null>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('customTheme');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  });

  const theme = useMemo<ThemeConfig>(() => {
    if (customTheme) return customTheme;
    return availableThemes[themeKey] ?? defaultTheme;
  }, [themeKey, customTheme]);

  const setCustomTheme = (t: ThemeConfig) => {
    setCustomThemeState(t);
    if (typeof window !== 'undefined') {
      localStorage.setItem('customTheme', JSON.stringify(t));
    }
  };

  const value = useMemo(
    () => ({ theme, themeKey, setThemeKey, setCustomTheme, hasCustomTheme: !!customTheme }),
    [theme, themeKey, customTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}


