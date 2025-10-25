// components/theme4/sections/home/FeaturesBarSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface FeaturesBarSectionProps {
  theme: Theme4;
}

export default function FeaturesBarSection({ theme }: FeaturesBarSectionProps) {
  const { featuresBar } = theme.pages.home;

  return (
    <section
      style={{
        background: featuresBar.background,
        padding: featuresBar.padding,
        borderTop: `1px solid ${theme.visuals.colors.background.alt}`,
        borderBottom: `1px solid ${theme.visuals.colors.background.alt}`,
      }}
    >
      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          {featuresBar.features.map((feature, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem",
                justifyContent: "center",
                textAlign: "left",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  fontSize: "2.5rem",
                  flexShrink: 0,
                }}
              >
                {feature.icon}
              </div>

              {/* Text */}
              <div>
                <div
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: theme.visuals.typography.weights.bold,
                    color: theme.visuals.colors.text.primary,
                    marginBottom: "0.25rem",
                    letterSpacing: "0.5px",
                    fontFamily: theme.visuals.typography.fonts.heading,
                  }}
                >
                  {feature.title}
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: theme.visuals.colors.text.secondary,
                    fontFamily: theme.visuals.typography.fonts.body,
                  }}
                >
                  {feature.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}