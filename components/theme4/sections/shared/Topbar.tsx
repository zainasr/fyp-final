// components/theme4/sections/shared/Topbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";

interface TopbarProps {
  theme: Theme4;
  storeName: string;
}

export default function Topbar({ theme, storeName }: TopbarProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!theme?.components?.topbar || !theme?.content?.topbar) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <div
      style={{
        height: theme.components.topbar.height,
        background: theme.visuals.colors.background.dark,
        color: theme.components.topbar.color,
        fontSize: theme.components.topbar.fontSize,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        fontWeight: theme.visuals.typography.weights.medium,
        borderBottom: `1px solid ${theme.visuals.colors.brand.primary}`,
      }}
    >
      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          width: "100%",
          padding: theme.components.topbar.padding,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div style={{ width: "30px" }}></div>

        <Link
          href={`/${storeName}/preview${theme.content.topbar.link}`}
          style={{
            color: theme.components.topbar.color,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: theme.visuals.effects.transitions.fast,
            flex: 1,
            justifyContent: "center",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
          }}
        >
          <span>{theme.content.topbar.message}</span>
          <span style={{ fontSize: "0.75rem" }}>→</span>
        </Link>

        <button
          onClick={() => setIsVisible(false)}
          style={{
            background: "transparent",
            border: "none",
            color: theme.components.topbar.color,
            cursor: "pointer",
            padding: "0.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.25rem",
            opacity: 0.8,
            transition: theme.visuals.effects.transitions.fast,
            width: "30px",
            height: "30px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
            e.currentTarget.style.borderRadius = "4px";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.8";
            e.currentTarget.style.background = "transparent";
          }}
          aria-label="Close announcement"
        >
          ×
        </button>
      </div>
    </div>
  );
}