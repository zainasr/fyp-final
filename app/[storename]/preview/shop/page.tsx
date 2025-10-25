'use client';

import React from 'react';
import ShopPageComponent from '../../../../components/pages/ShopPageComponent';
import Theme2ShopPage from '../../../../components/theme2/pages/ShopPage';
import Theme4ShopPage from '../../../../components/theme4/pages/ShopPage';
import { usePreviewTheme } from '../../../../context/PreviewThemeProvider';

export default function Shop() {
  const { themeVersion } = usePreviewTheme();

  if (themeVersion === 2) {
    return <Theme2ShopPage />;
  }

  if (themeVersion === 4) {
    return <Theme4ShopPage />;
  }

  return <ShopPageComponent />;
}