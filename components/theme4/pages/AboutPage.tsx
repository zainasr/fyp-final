// components/theme4/pages/AboutPage.tsx
"use client";

import React from "react";
import { useParams } from "next/navigation";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../types/styles";

// Import modular sections
import StorySection from "../sections/about/StorySection";
import MissionVisionSection from "../sections/about/MissionVisionSection";
import ValuesSection from "../sections/about/ValuesSection";
import TimelineSection from "../sections/about/TimelineSection";
import CTASection from "../sections/about/CTASection";

// Import shared components
import LoadingSpinner from "../sections/shared/LoadingSpinner";
import ErrorDisplay from "../sections/shared/ErrorDisplay";
import FontLoader from "../sections/shared/FontLoader";

export default function AboutPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const params = useParams();
  const storeName = params.storename as string;

  if (loading) {
    return (
      <div>
        <FontLoader />
        <LoadingSpinner theme={theme} />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <FontLoader />
        <ErrorDisplay theme={theme} error={error} />
      </div>
    );
  }

  return (
    <div>
      <FontLoader />
      <div
        style={{
          backgroundColor: theme?.visuals?.colors?.background?.main || "#FFFFFF",
          fontFamily: theme?.visuals?.typography?.fonts?.body || "sans-serif",
        }}
      >
        <StorySection theme={theme} />
        <MissionVisionSection theme={theme} />
        <ValuesSection theme={theme} />
        <TimelineSection theme={theme} />
        <CTASection theme={theme} storeName={storeName} />
      </div>
    </div>
  );
}