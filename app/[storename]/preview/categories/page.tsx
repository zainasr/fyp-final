'use client';

import React from 'react';
import CategoriesPageComponent from '@/components/pages/CategoriesPageComponent';
import Theme2CategoriesPage from '@/components/theme2/pages/CategoriesPage';
import Theme4CategoriesPage from '@/components/theme4/pages/CategoriesPage';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';

export default function CategoriesPage() {
  const { themeVersion } = usePreviewTheme();

  if (themeVersion === 2) {
    return <Theme2CategoriesPage />;
  }

  if (themeVersion === 4) {
    return <Theme4CategoriesPage />;
  }

  return <CategoriesPageComponent />;
}