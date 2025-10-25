'use client';

import React from 'react';
import AboutPageComponent from '../../../../components/pages/AboutPageComponent';
import Theme2AboutPage from '../../../../components/theme2/pages/AboutPage';
import Theme4AboutPage from '../../../../components/theme4/pages/AboutPage';
import { usePreviewTheme } from '../../../../context/PreviewThemeProvider';

export default function About() {
  const { themeVersion } = usePreviewTheme();

  if (themeVersion === 2) {
    return <Theme2AboutPage />;
  }

  if (themeVersion === 4) {
    return <Theme4AboutPage />;
  }

  return <AboutPageComponent />;
}