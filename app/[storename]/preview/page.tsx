'use client';

import React from 'react';
import HomePageComponent from '../../../components/pages/HomePageComponent';
import Theme2HomePage from '../../../components/theme2/pages/HomePage';
import { usePreviewTheme } from '../../../context/PreviewThemeProvider';

export default function PreviewHome() {
  const { themeVersion } = usePreviewTheme();

  // Render the appropriate theme component
  if (themeVersion === 2) {
    return <Theme2HomePage />;
  }

  return <HomePageComponent />;
}


