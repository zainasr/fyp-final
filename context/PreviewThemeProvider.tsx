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

        if (data.store.theme_data) {
          const themeData = JSON.parse(data.store.theme_data);

          if (storeThemeVersion === 4) {
            const { theme4Config } = await import(
              "@/components/theme4/config/theme4Config"
            );
            setTheme(theme4Config);
          } else {
            setTheme(themeData);
          }
        } else if (data.store.theme) {
          if (storeThemeVersion === 4) {
            const { theme4Config } = await import(
              "@/components/theme4/config/theme4Config"
            );
            setTheme(theme4Config);
          } else {
            setTheme(data.store.theme);
          }
        } else {
          if (storeThemeVersion === 4) {
            const { theme4Config } = await import(
              "@/components/theme4/config/theme4Config"
            );
            setTheme(theme4Config);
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
