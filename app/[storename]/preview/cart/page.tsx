'use client';

import React from 'react';
import CartPageComponent from '../../../../components/pages/CartPageComponent';
import Theme2CartPage from '../../../../components/theme2/pages/CartPage';
import Theme4CartPage from '../../../../components/theme4/pages/CartPage';
import { usePreviewTheme } from '../../../../context/PreviewThemeProvider';

export default function Cart() {
  const { themeVersion } = usePreviewTheme();

  if (themeVersion === 2) {
    return <Theme2CartPage />;
  }

  if (themeVersion === 4) {
    return <Theme4CartPage />;
  }

  return <CartPageComponent />;
}