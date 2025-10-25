// components/theme4/sections/about/MissionVisionSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface MissionVisionSectionProps {
  theme: Theme4;
}

export default function MissionVisionSection({ theme }: MissionVisionSectionProps) {
  const { mission } = theme.pages.about;
  const { missionTitle, missionText, visionTitle, visionText } = theme.content.about;

  return (
    <section
      style={{
        padding: mission.padding,
        background: mission.background,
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
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {/* Mission Card */}
          <div
            style={{
              background: theme.visuals.colors.background.main,
              padding: "3rem",
              borderRadius: theme.visuals.effects.radius.large,
              boxShadow: theme.visuals.effects.shadows.medium,
              position: "relative",
              overflow: "hidden",
              transition: theme.visuals.effects.transitions.normal,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
            }}
          >
            {/* Decorative gradient */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: mission.cards[0].iconBackground,
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "80px",
                height: "80px",
                background: mission.cards[0].iconBackground,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                marginBottom: "2rem",
                boxShadow: "0 8px 20px rgba(124,58,237,0.25)",
              }}
            >
              {mission.cards[0].icon}
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: "1.875rem",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.primary,
                marginBottom: "1.25rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              {missionTitle}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: "1.75",
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              {missionText}
            </p>
          </div>

          {/* Vision Card */}
          <div
            style={{
              background: theme.visuals.colors.background.main,
              padding: "3rem",
              borderRadius: theme.visuals.effects.radius.large,
              boxShadow: theme.visuals.effects.shadows.medium,
              position: "relative",
              overflow: "hidden",
              transition: theme.visuals.effects.transitions.normal,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
            }}
          >
            {/* Decorative gradient */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: mission.cards[1].iconBackground,
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "80px",
                height: "80px",
                background: mission.cards[1].iconBackground,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                marginBottom: "2rem",
                boxShadow: "0 8px 20px rgba(245,158,11,0.25)",
              }}
            >
              {mission.cards[1].icon}
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: "1.875rem",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.primary,
                marginBottom: "1.25rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              {visionTitle}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: "1.75",
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              {visionText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}