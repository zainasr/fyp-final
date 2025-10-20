"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { defaultTheme } from '../config/defaultTheme';
import type { ThemeConfig } from '../types/styles';
import type { Theme2 } from '../components/theme2/types/styles';

type StoreMetadata = {
  id: number;
  store_name: string;
  display_name: string;
  description: string;
  is_active: boolean;
};

type PreviewThemeContextValue = {
  theme: ThemeConfig | Theme2;
  themeVersion: number;
  storeMetadata: StoreMetadata | null;
  loading: boolean;
  error: string | null;
};

const PreviewThemeContext = createContext<PreviewThemeContextValue | undefined>(undefined);

export function PreviewThemeProvider({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const storeName = params.storename as string;
  const [theme, setTheme] = useState<ThemeConfig | Theme2>(defaultTheme);
  const [themeVersion, setThemeVersion] = useState<number>(1);
  const [storeMetadata, setStoreMetadata] = useState<StoreMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (storeName) {
      fetchStoreTheme(storeName);
    } else {
      setLoading(false);
    }
  }, [storeName]);

  // Listen for theme updates from editor iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from same origin for security
      if (event.origin !== window.location.origin) {
        return;
      }

      if (event.data && event.data.type === 'THEME_UPDATE' && event.data.theme) {
        console.log('Received theme update from editor:', event.data.theme);
        setTheme(event.data.theme);
      }
    };

    window.addEventListener('message', handleMessage);
    
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const fetchStoreTheme = async (name: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/stores/by-name/${name}`);
      
      if (response.ok) {
        const data = await response.json();
        
        setStoreMetadata({
          id: data.store.id,
          store_name: data.store.store_name,
          display_name: data.store.display_name,
          description: data.store.description,
          is_active: data.store.is_active
        });
        
        // Set theme version from store data
        const storeThemeVersion = data.store.theme_version || data.store.store_theme_version || 1;
        setThemeVersion(storeThemeVersion);
        
        if (data.store.theme_data) {
          const themeData = JSON.parse(data.store.theme_data);
          setTheme(themeData);
        } else if (data.store.theme) {
          // Theme is already parsed in the API response
          setTheme(data.store.theme);
        } else {
          // No theme found, use default
          setTheme(defaultTheme);
        }
      } else if (response.status === 404) {
        setError(`Store "${name}" not found`);
      } else {
        setError('Failed to load store theme');
      }
    } catch (error) {
      console.error('Error fetching store theme:', error);
      setError('Network error while loading store theme');
      setTheme(defaultTheme); // Fallback to default theme
    } finally {
      setLoading(false);
    }
  };

  const value = {
    theme,
    themeVersion,
    storeMetadata,
    loading,
    error
  };

  return (
    <PreviewThemeContext.Provider value={value}>
      {children}
    </PreviewThemeContext.Provider>
  );
}

export function usePreviewTheme() {
  const ctx = useContext(PreviewThemeContext);
  if (!ctx) {
    throw new Error('usePreviewTheme must be used within a PreviewThemeProvider');
  }
  return ctx;
}