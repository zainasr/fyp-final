'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeConfig } from '../types/styles';
import { Theme2 } from '../components/theme2/types/styles';
import { Theme4 } from '../components/theme4/types/styles';
import { defaultTheme } from '../config/defaultTheme';

interface EditorThemeContextType {
  theme: ThemeConfig | Theme2 | Theme4;
  themeVersion: number;
  updateTheme: (updates: Partial<ThemeConfig> | Partial<Theme2> | Partial<Theme4>) => void;
  resetTheme: () => void;
  saveTheme: () => Promise<void>;
  isLoading: boolean;
  isSaving: boolean;
}

const EditorThemeContext = createContext<EditorThemeContextType | undefined>(undefined);

interface EditorThemeProviderProps {
  children: ReactNode;
  storeName: string;
  initialTheme?: ThemeConfig | Theme2 | Theme4;
}

export function EditorThemeProvider({ children, storeName, initialTheme }: EditorThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeConfig | Theme2 | Theme4>(initialTheme || defaultTheme);
  const [themeVersion, setThemeVersion] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Detect theme version from initialTheme or database
  useEffect(() => {
    const detectThemeVersion = async () => {
      if (initialTheme) {
        // Check if it's Theme4 (has navbar and visuals properties)
        if ('navbar' in initialTheme && 'visuals' in initialTheme && 'content' in initialTheme) {
          console.log('[EditorThemeProvider] Detected Theme4 from initialTheme');
          setThemeVersion(4);
          setTheme(initialTheme);
        }
        // Check if it's Theme2 (has sections property)
        else if ('sections' in initialTheme) {
          console.log('[EditorThemeProvider] Detected Theme2 from initialTheme');
          setThemeVersion(2);
          setTheme(initialTheme);
        } 
        // Otherwise it's Theme1
        else {
          console.log('[EditorThemeProvider] Detected Theme1 from initialTheme');
          setThemeVersion(1);
          setTheme(initialTheme);
        }
      } else {
        // Load from database if no initialTheme
        loadThemeFromDatabase();
      }
    };
    
    detectThemeVersion();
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
          
          // Handle Theme4 specially
          if (storeThemeVersion === 4) {
            if (storeData.store.theme_data) {
              try {
                const theme4Data = JSON.parse(storeData.store.theme_data);
                setTheme(theme4Data);
              } catch (parseError) {
                console.error('Failed to parse Theme4 data:', parseError);
                // Load default theme4Config as fallback
                const { theme4Config } = await import('../components/theme4/config/theme4Config');
                setTheme(theme4Config);
              }
            } else if (storeData.store.theme) {
              setTheme(storeData.store.theme);
            } else {
              // Load default theme4Config
              const { theme4Config } = await import('../components/theme4/config/theme4Config');
              setTheme(theme4Config);
            }
          } else {
            // Handle Theme 1 and Theme 2
            if (storeData.store.theme_data) {
              try {
                const themeData = JSON.parse(storeData.store.theme_data);
                setTheme(themeData);
              } catch {
                if (storeData.store.theme) {
                  setTheme({ ...defaultTheme, ...storeData.store.theme });
                }
              }
            } else if (storeData.store.theme) {
              setTheme({ ...defaultTheme, ...storeData.store.theme });
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTheme = (updates: Partial<ThemeConfig> | Partial<Theme2> | Partial<Theme4> | ThemeConfig | Theme2 | Theme4) => {
    setTheme((prevTheme: ThemeConfig | Theme2 | Theme4) => {
      // Check if this is a full theme replacement (has all major keys)
      const isFullThemeUpdate = 
        ('visuals' in updates && 'content' in updates && 'navbar' in updates) || // Theme4
        ('sections' in updates && 'content' in updates) || // Theme2
        ('colors' in updates && 'typography' in updates); // Theme1
      
      if (isFullThemeUpdate) {
        // Complete theme replacement
        console.log('[EditorThemeProvider] Full theme update');
        return updates as any;
      } else {
        // Partial update - deep merge
        console.log('[EditorThemeProvider] Partial theme update');
        const newTheme = JSON.parse(JSON.stringify(prevTheme)); // Deep clone
        
        // Deep merge the updates
        const deepMerge = (target: any, source: any) => {
          for (const key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
              if (!target[key]) target[key] = {};
              deepMerge(target[key], source[key]);
            } else {
              target[key] = source[key];
            }
          }
        };
        
        deepMerge(newTheme, updates);
        return newTheme;
      }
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