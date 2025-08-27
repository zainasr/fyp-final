'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeConfig } from '../types/styles';
import { defaultTheme } from '../config/defaultTheme';

interface EditorThemeContextType {
  theme: ThemeConfig;
  updateTheme: (updates: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
  saveTheme: () => Promise<void>;
  isLoading: boolean;
  isSaving: boolean;
}

const EditorThemeContext = createContext<EditorThemeContextType | undefined>(undefined);

interface EditorThemeProviderProps {
  children: ReactNode;
  storeName: string;
  initialTheme?: ThemeConfig;
}

export function EditorThemeProvider({ children, storeName, initialTheme }: EditorThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeConfig>(initialTheme || defaultTheme);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load theme from database
  useEffect(() => {
    if (!initialTheme) {
      loadThemeFromDatabase();
    }
  }, [storeName, initialTheme]);

  const loadThemeFromDatabase = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/stores/by-name/${storeName}`);
      if (response.ok) {
        const storeData = await response.json();
        if (storeData.theme) {
          setTheme({ ...defaultTheme, ...storeData.theme });
        }
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTheme = (updates: Partial<ThemeConfig>) => {
    setTheme((prevTheme: ThemeConfig) => {
      const newTheme = { ...prevTheme };
      
      // Deep merge the updates
      Object.keys(updates).forEach(key => {
        const updateKey = key as keyof ThemeConfig;
        if (typeof updates[updateKey] === 'object' && updates[updateKey] !== null) {
          newTheme[updateKey] = { ...newTheme[updateKey], ...updates[updateKey] } as any;
        } else {
          newTheme[updateKey] = updates[updateKey] as any;
        }
      });
      
      return newTheme;
    });
  };

  const resetTheme = () => {
    setTheme(defaultTheme);
  };

  const saveTheme = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/stores/by-name/${storeName}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ theme }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save theme');
      }
    } catch (error) {
      console.error('Failed to save theme:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const value: EditorThemeContextType = {
    theme,
    updateTheme,
    resetTheme,
    saveTheme,
    isLoading,
    isSaving,
  };

  return (
    <EditorThemeContext.Provider value={value}>
      {children}
    </EditorThemeContext.Provider>
  );
}

export function useEditorTheme() {
  const context = useContext(EditorThemeContext);
  if (context === undefined) {
    throw new Error('useEditorTheme must be used within an EditorThemeProvider');
  }
  return context;
}