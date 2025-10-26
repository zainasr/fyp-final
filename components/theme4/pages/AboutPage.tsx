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

  // Validate Theme4 structure
  const isValidTheme4 = !!(
    theme?.pages?.about &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.about &&
    theme?.layout
  );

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

  if (!isValidTheme4) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f8f9fa",
        fontFamily: "Inter, sans-serif"
      }}>
        <div style={{
          textAlign: "center",
          padding: "2rem",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
        }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#dc3545" }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ color: "#666" }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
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