// components/theme4/sections/about/TimelineSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface TimelineSectionProps {
  theme: Theme4;
}

export default function TimelineSection({ theme }: TimelineSectionProps) {
  const { timeline } = theme.pages.about;

  return (
    <section
      style={{
        padding: timeline.padding,
        background: timeline.background,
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
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.5rem)",
              fontWeight: theme.visuals.typography.weights.bold,
              color: theme.visuals.colors.text.primary,
              marginBottom: "0.75rem",
              fontFamily: theme.visuals.typography.fonts.heading,
            }}
          >
            {timeline.title}
          </h2>
          <p
            style={{
              fontSize: theme.visuals.typography.sizes.body,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {timeline.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", maxWidth: "900px", margin: "0 auto" }}>
          {/* Center line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "0",
              bottom: "0",
              width: "3px",
              background: `linear-gradient(to bottom, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
              transform: "translateX(-50%)",
              opacity: 0.3,
            }}
          />

          {/* Timeline Events */}
          {timeline.events.map((event, index) => (
            <div
              key={index}
              style={{
                position: "relative",
                marginBottom: "4rem",
                display: "flex",
                alignItems: "center",
                justifyContent: index % 2 === 0 ? "flex-start" : "flex-end",
              }}
            >
              {/* Event Card */}
              <div
                style={{
                  width: "calc(50% - 3rem)",
                  background: theme.visuals.colors.background.main,
                  padding: "2rem",
                  borderRadius: theme.visuals.effects.radius.large,
                  boxShadow: theme.visuals.effects.shadows.small,
                  transition: theme.visuals.effects.transitions.normal,
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.small;
                }}
              >
                {/* Arrow pointing to center */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    [index % 2 === 0 ? "right" : "left"]: "-20px",
                    width: 0,
                    height: 0,
                    borderTop: "10px solid transparent",
                    borderBottom: "10px solid transparent",
                    [index % 2 === 0 ? "borderLeft" : "borderRight"]: `20px solid ${theme.visuals.colors.background.main}`,
                    transform: "translateY(-50%)",
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    fontSize: "2.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  {event.icon}
                </div>

                {/* Year */}
                <div
                  style={{
                    display: "inline-block",
                    background: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
                    color: theme.visuals.colors.text.inverse,
                    padding: "0.5rem 1rem",
                    borderRadius: "100px",
                    fontSize: theme.visuals.typography.sizes.small,
                    fontWeight: theme.visuals.typography.weights.bold,
                    marginBottom: "1rem",
                    fontFamily: theme.visuals.typography.fonts.heading,
                  }}
                >
                  {event.year}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: theme.visuals.typography.weights.bold,
                    color: theme.visuals.colors.text.primary,
                    marginBottom: "0.75rem",
                    fontFamily: theme.visuals.typography.fonts.heading,
                  }}
                >
                  {event.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: theme.visuals.typography.sizes.body,
                    color: theme.visuals.colors.text.secondary,
                    lineHeight: "1.6",
                    fontFamily: theme.visuals.typography.fonts.body,
                  }}
                >
                  {event.description}
                </p>
              </div>

              {/* Center dot */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: "20px",
                  height: "20px",
                  background: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
                  borderRadius: "50%",
                  transform: "translate(-50%, -50%)",
                  boxShadow: `0 0 0 4px ${theme.visuals.colors.background.main}, 0 0 0 8px ${theme.visuals.colors.brand.primary}30`,
                  zIndex: 2,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}