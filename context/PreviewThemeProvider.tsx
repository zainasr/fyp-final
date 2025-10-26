"use client";

import { useParams } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
import type { Theme2 } from "../components/theme2/types/styles";
import type { Theme4 } from "../components/theme4/types/styles"; // ✅ Added
import { defaultTheme } from "../config/defaultTheme";
import type { ThemeConfig } from "../types/styles";

type StoreMetadata = {
  id: number;
  store_name: string;
  display_name: string;
  description: string;
  is_active: boolean;
};

type PreviewThemeContextValue = {
  theme: ThemeConfig | Theme2 | Theme4; // ✅ Added Theme4
  themeVersion: number;
  storeMetadata: StoreMetadata | null;
  loading: boolean;
  error: string | null;
};

const PreviewThemeContext = createContext<PreviewThemeContextValue | undefined>(
  undefined
);

// Theme4 validation helper function
function isTheme4Valid(theme: any): boolean {
  return !!(
    theme?.visuals?.colors?.background?.alt &&
    theme?.visuals?.colors?.background?.main &&
    theme?.visuals?.colors?.background?.dark &&
    theme?.visuals?.colors?.brand?.primary &&
    theme?.visuals?.colors?.brand?.secondary &&
    theme?.visuals?.colors?.brand?.accent &&
    theme?.visuals?.colors?.text?.primary &&
    theme?.visuals?.colors?.text?.secondary &&
    theme?.visuals?.colors?.text?.inverse &&
    theme?.visuals?.typography?.fonts?.body &&
    theme?.visuals?.typography?.fonts?.heading &&
    theme?.visuals?.typography?.sizes &&
    theme?.visuals?.typography?.weights &&
    theme?.visuals?.effects?.transitions?.normal &&
    theme?.visuals?.effects?.shadows &&
    theme?.visuals?.effects?.radius &&
    theme?.navbar?.height &&
    theme?.navbar?.background &&
    theme?.navbar?.links &&
    theme?.navbar?.cart &&
    theme?.navbar?.mobile &&
    theme?.components &&
    theme?.pages &&
    theme?.content &&
    theme?.layout
  );
}

export function PreviewThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const storeName = params.storename as string;
  const [theme, setTheme] = useState<ThemeConfig | Theme2 | Theme4>(
    defaultTheme
  );
  const [themeVersion, setThemeVersion] = useState<number>(1);
  const [storeMetadata, setStoreMetadata] = useState<StoreMetadata | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (storeName) {
      fetchStoreTheme(storeName);
    } else {
      setLoading(false);
    }
  }, [storeName]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (
        event.data &&
        event.data.type === "THEME_UPDATE" &&
        event.data.theme
      ) {
        console.log("Received theme update from editor:", event.data.theme);
        setTheme(event.data.theme);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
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
          is_active: data.store.is_active,
        });

        const storeThemeVersion =
          data.store.theme_version || data.store.store_theme_version || 1;
        setThemeVersion(storeThemeVersion);

        // For Theme4, try to use database theme, but validate and fallback to default if needed
        if (storeThemeVersion === 4) {
          const { theme4Config } = await import(
            "@/components/theme4/config/theme4Config"
          );
          
          let themeToUse = theme4Config; // Default fallback
          
          // Try to load custom theme from database
          if (data.store.theme_data) {
            try {
              const customTheme = JSON.parse(data.store.theme_data);
              
              // Validate the custom theme structure
              if (isTheme4Valid(customTheme)) {
                themeToUse = customTheme;
                console.log("Using custom Theme4 from database");
              } else {
                console.warn("Custom Theme4 is invalid, using default theme4Config");
              }
            } catch (parseError) {
              console.error("Failed to parse Theme4 data:", parseError);
              console.warn("Using default theme4Config");
            }
          } else if (data.store.theme) {
            // Try the theme field as well
            try {
              if (isTheme4Valid(data.store.theme)) {
                themeToUse = data.store.theme;
                console.log("Using custom Theme4 from store.theme");
              } else {
                console.warn("Store theme is invalid, using default theme4Config");
              }
            } catch {
              console.warn("Using default theme4Config");
            }
          } else {
            console.log("No custom theme found, using default theme4Config");
          }
          
          // Final validation before setting
          if (!isTheme4Valid(themeToUse)) {
            setError("Theme4 configuration is corrupted. Using default theme.");
            themeToUse = theme4Config;
          }
          
          setTheme(themeToUse);
        } else {
          // For other theme versions, use database theme or defaults
          if (data.store.theme_data) {
            const themeData = JSON.parse(data.store.theme_data);
            setTheme(themeData);
          } else if (data.store.theme) {
            setTheme(data.store.theme);
          } else {
            setTheme(defaultTheme);
          }
        }
      } else if (response.status === 404) {
        setError(`Store "${name}" not found`);
      } else {
        setError("Failed to load store theme");
      }
    } catch (error) {
      console.error("Error fetching store theme:", error);
      setError("Network error while loading store theme");
      setTheme(defaultTheme);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    theme,
    themeVersion,
    storeMetadata,
    loading,
    error,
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
    throw new Error(
      "usePreviewTheme must be used within a PreviewThemeProvider"
    );
  }
  return ctx;
}
