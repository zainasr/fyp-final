// components/theme4/sections/about/StorySection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface StorySectionProps {
  theme: Theme4;
}

export default function StorySection({ theme }: StorySectionProps) {
  const { story } = theme.pages.about;
  const { storyTitle, storyParagraph1, storyParagraph2, storyParagraph3 } = theme.content.about;

  return (
    <section
      style={{
        padding: story.padding,
        background: story.background,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "300px",
          height: "300px",
          background: `radial-gradient(circle, ${theme.visuals.colors.brand.primary}10, transparent)`,
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* Text Content */}
          <div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.5rem)",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.primary,
                marginBottom: "1.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              {storyTitle}
            </h2>

            <div style={{ marginBottom: "2rem" }}>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: "1.8",
                  color: theme.visuals.colors.text.secondary,
                  marginBottom: "1.25rem",
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              >
                {storyParagraph1}
              </p>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: "1.8",
                  color: theme.visuals.colors.text.secondary,
                  marginBottom: "1.25rem",
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              >
                {storyParagraph2}
              </p>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: "1.8",
                  color: theme.visuals.colors.text.secondary,
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              >
                {storyParagraph3}
              </p>
            </div>

            {/* Stats Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "1.5rem",
                marginTop: "2.5rem",
              }}
            >
              {story.stats.map((stat, index) => (
                <div
                  key={index}
                  style={{
                    padding: "1.5rem",
                    background: theme.visuals.colors.background.main,
                    borderRadius: theme.visuals.effects.radius.medium,
                    boxShadow: theme.visuals.effects.shadows.small,
                    textAlign: "center",
                    transition: theme.visuals.effects.transitions.normal,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.small;
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                    {stat.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "2rem",
                      fontWeight: theme.visuals.typography.weights.bold,
                      color: theme.visuals.colors.brand.primary,
                      marginBottom: "0.25rem",
                      fontFamily: theme.visuals.typography.fonts.heading,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: theme.visuals.typography.sizes.small,
                      color: theme.visuals.colors.text.secondary,
                      fontFamily: theme.visuals.typography.fonts.body,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            style={{
              position: "relative",
            }}
          >
            <div
              style={{
                borderRadius: story.image.borderRadius,
                overflow: "hidden",
                boxShadow: theme.visuals.effects.shadows.large,
                position: "relative",
              }}
            >
              <img
                src={story.image.url}
                alt="Our Story"
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}20, transparent)`,
                }}
              />
            </div>

            {/* Decorative gradient border */}
            <div
              style={{
                position: "absolute",
                inset: "-8px",
                background: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
                borderRadius: story.image.borderRadius,
                zIndex: -1,
                opacity: 0.2,
                filter: "blur(15px)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}