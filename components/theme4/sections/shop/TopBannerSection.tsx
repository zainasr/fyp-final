// components/theme4/sections/shop/TopBannerSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface TopBannerSectionProps {
  theme: Theme4;
}

export default function TopBannerSection({ theme }: TopBannerSectionProps) {
  const { topBanner } = theme.pages.shop;

  return (
    <div
      style={{
        padding: topBanner.padding,
        background: topBanner.background,
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated shine effect */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
          animation: "shine 3s infinite",
          pointerEvents: "none",
        }}
      />

      <p
        style={{
          color: topBanner.textColor,
          fontSize: topBanner.fontSize,
          fontWeight: theme.visuals.typography.weights.semibold,
          margin: 0,
          fontFamily: theme.visuals.typography.fonts.body,
          position: "relative",
          zIndex: 1,
        }}
      >
        {topBanner.text}
      </p>

      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}