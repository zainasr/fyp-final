'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeConfig } from '../types/styles';
import { Theme2 } from '../components/theme2/types/styles';
import { defaultTheme } from '../config/defaultTheme';

interface EditorThemeContextType {
  theme: ThemeConfig | Theme2;
  themeVersion: number;
  updateTheme: (updates: Partial<ThemeConfig> | Partial<Theme2>) => void;
  resetTheme: () => void;
  saveTheme: () => Promise<void>;
  isLoading: boolean;
  isSaving: boolean;
}

const EditorThemeContext = createContext<EditorThemeContextType | undefined>(undefined);

interface EditorThemeProviderProps {
  children: ReactNode;
  storeName: string;
  initialTheme?: ThemeConfig | Theme2;
}

export function EditorThemeProvider({ children, storeName, initialTheme }: EditorThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeConfig | Theme2>(initialTheme || defaultTheme);
  const [themeVersion, setThemeVersion] = useState<number>(1);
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
        if (storeData.store) {
          // Set theme version
          const storeThemeVersion = storeData.store.theme_version || storeData.store.store_theme_version || 1;
          setThemeVersion(storeThemeVersion);
          
          if (storeData.store.theme) {
            setTheme({ ...defaultTheme, ...storeData.store.theme });
          }
        }
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTheme = (updates: Partial<ThemeConfig> | Partial<Theme2>) => {
    setTheme((prevTheme: ThemeConfig | Theme2) => {
      const newTheme = { ...prevTheme } as any;
      
      // Deep merge the updates
      Object.keys(updates).forEach(key => {
        const updateKey = key as keyof (ThemeConfig | Theme2);
        if (typeof (updates as any)[updateKey] === 'object' && (updates as any)[updateKey] !== null) {
          newTheme[updateKey] = { ...newTheme[updateKey], ...(updates as any)[updateKey] };
        } else {
          newTheme[updateKey] = (updates as any)[updateKey];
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
    themeVersion,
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