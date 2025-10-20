'use client';

import React from 'react';
import ShopPageComponent from '../../../../components/pages/ShopPageComponent';
import Theme2ShopPage from '../../../../components/theme2/pages/ShopPage';
import { usePreviewTheme } from '../../../../context/PreviewThemeProvider';

export default function Shop() {
  const { themeVersion } = usePreviewTheme();

  if (themeVersion === 2) {
    return <Theme2ShopPage />;
  }

  return <ShopPageComponent />;
}