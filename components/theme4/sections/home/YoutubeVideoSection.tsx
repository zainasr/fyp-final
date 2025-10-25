// components/theme4/sections/home/YoutubeVideoSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface YoutubeVideoSectionProps {
  theme: Theme4;
}

export default function YoutubeVideoSection({ theme }: YoutubeVideoSectionProps) {
  const { youtubeVideo } = theme.pages.home;

  return (
    <section
      style={{
        padding: youtubeVideo.padding,
        background: youtubeVideo.background,
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: youtubeVideo.badge.background,
              color: youtubeVideo.badge.color,
              padding: "0.5rem 1.25rem",
              borderRadius: "100px",
              fontSize: theme.visuals.typography.sizes.small,
              fontWeight: theme.visuals.typography.weights.semibold,
              marginBottom: "1rem",
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            {youtubeVideo.badge.text}
          </div>

          {/* Title */}
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.5rem)",
              fontWeight: theme.visuals.typography.weights.bold,
              color: theme.visuals.colors.text.primary,
              marginBottom: "0.75rem",
              fontFamily: theme.visuals.typography.fonts.heading,
            }}
          >
            {youtubeVideo.title}
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontSize: theme.visuals.typography.sizes.body,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {youtubeVideo.subtitle}
          </p>
        </div>

        {/* Video Container */}
        <div
          style={{
            maxWidth: youtubeVideo.maxWidth,
            margin: "0 auto",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "relative",
              paddingTop: `calc(100% / (${youtubeVideo.videoAspectRatio.replace("/", "/")}))`,
              borderRadius: theme.visuals.effects.radius.large,
              overflow: "hidden",
              boxShadow: theme.visuals.effects.shadows.large,
              background: theme.visuals.colors.background.alt,
            }}
          >
            <iframe
              src={youtubeVideo.videoUrl}
              title={youtubeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>

          {/* Decorative gradient border */}
          <div
            style={{
              position: "absolute",
              inset: "-4px",
              background: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
              borderRadius: theme.visuals.effects.radius.large,
              zIndex: -1,
              opacity: 0.3,
              filter: "blur(20px)",
            }}
          />
        </div>
      </div>
    </section>
  );
}