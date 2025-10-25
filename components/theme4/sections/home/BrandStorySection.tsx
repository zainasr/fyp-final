// components/theme4/sections/home/BrandStorySection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";

interface BrandStorySectionProps {
  theme: Theme4;
  storeName: string;
}

export default function BrandStorySection({
  theme,
  storeName,
}: BrandStorySectionProps) {
  return (
    <section
      style={{
        padding: theme.pages.home.brandStory.padding,
        background: theme.pages.home.brandStory.background,
        textAlign: theme.pages.home.brandStory.textAlign as any,
      }}
    >
      <div
        style={{
          maxWidth: theme.pages.home.brandStory.content.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
        }}
      >
        <h2
          style={{
            fontSize: theme.pages.home.brandStory.title.fontSize,
            color: theme.pages.home.brandStory.title.color,
            fontWeight: theme.visuals.typography.weights.bold,
            marginBottom: theme.pages.home.brandStory.title.marginBottom,
          }}
        >
          {theme.content.home.brandStoryTitle}
        </h2>

        <p
          style={{
            fontSize: theme.pages.home.brandStory.content.fontSize,
            lineHeight: theme.pages.home.brandStory.content.lineHeight,
            color: theme.visuals.colors.text.secondary,
            marginBottom: "2rem",
          }}
        >
          {theme.content.home.brandStoryText}
        </p>

        <Link href={`/${storeName}/preview/about`}>
          <button
            style={{
              padding: theme.components.button.sizes.medium.padding,
              fontSize: theme.components.button.sizes.medium.fontSize,
              background: "transparent",
              color: theme.visuals.colors.brand.primary,
              border: `2px solid ${theme.visuals.colors.brand.primary}`,
              borderRadius: theme.visuals.effects.radius.medium,
              fontWeight: theme.visuals.typography.weights.semibold,
              cursor: "pointer",
              transition: theme.visuals.effects.transitions.normal,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                theme.visuals.colors.brand.primary;
              e.currentTarget.style.color = theme.visuals.colors.text.inverse;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = theme.visuals.colors.brand.primary;
            }}
          >
            Learn More About Us →
          </button>
        </Link>
      </div>
    </section>
  );
}