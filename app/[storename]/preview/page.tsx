"use client";

import React from "react";
import HomePageComponent from "../../../components/pages/HomePageComponent";
import Theme2HomePage from "../../../components/theme2/pages/HomePage";
import Theme4HomePage from "../../../components/theme4/pages/HomePage";
import { usePreviewTheme } from "../../../context/PreviewThemeProvider";

export default function PreviewHome() {
  const { themeVersion } = usePreviewTheme();

  // Render the appropriate theme component
  if (themeVersion === 2) {
    return <Theme2HomePage />;
  }

  if (themeVersion === 4) {
    return <Theme4HomePage />;
  }

  // Default to Theme 1
  return <HomePageComponent />;
}
