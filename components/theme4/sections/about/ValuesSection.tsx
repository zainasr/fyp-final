// components/theme4/sections/about/ValuesSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface ValuesSectionProps {
  theme: Theme4;
}

export default function ValuesSection({ theme }: ValuesSectionProps) {
  const { values } = theme.pages.about;

  return (
    <section
      style={{
        padding: values.padding,
        background: values.background,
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
            {values.title}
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
            {values.subtitle}
          </p>
        </div>

        {/* Values Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {values.items.map((value, index) => (
            <div
              key={index}
              style={{
                background: theme.visuals.colors.background.main,
                padding: "2.5rem",
                borderRadius: theme.visuals.effects.radius.large,
                boxShadow: theme.visuals.effects.shadows.small,
                transition: theme.visuals.effects.transitions.normal,
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.small;
              }}
            >
              {/* Decorative corner gradient */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "100px",
                  height: "100px",
                  background: `radial-gradient(circle at top right, ${value.color}15, transparent)`,
                  pointerEvents: "none",
                }}
              />

              {/* Icon */}
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "1.5rem",
                  display: "inline-block",
                  animation: "float 3s ease-in-out infinite",
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                {value.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: theme.visuals.typography.weights.bold,
                  color: theme.visuals.colors.text.primary,
                  marginBottom: "1rem",
                  fontFamily: theme.visuals.typography.fonts.heading,
                }}
              >
                {value.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: theme.visuals.typography.sizes.body,
                  lineHeight: "1.7",
                  color: theme.visuals.colors.text.secondary,
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              >
                {value.description}
              </p>

              {/* Bottom accent line */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: value.color,
                  transformOrigin: "left",
                  transform: "scaleX(0)",
                  transition: theme.visuals.effects.transitions.normal,
                }}
                className="accent-line"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        div:hover .accent-line {
          transform: scaleX(1);
        }
      `}</style>
    </section>
  );
}