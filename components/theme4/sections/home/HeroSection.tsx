// components/theme4/sections/home/HeroSection.tsx (UPDATED)
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";

interface HeroSectionProps {
  theme: Theme4;
  storeName: string;
}

export default function HeroSection({ theme, storeName }: HeroSectionProps) {
  return (
    <section
      style={{
        height: theme.pages.home.hero.height,
        background: `${theme.pages.home.hero.overlay}, url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop') center/cover no-repeat`,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: theme.visuals.colors.text.inverse,
      }}
    >
      {/* Animated gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 50%, rgba(245,158,11,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(124,58,237,0.3) 0%, transparent 50%)",
          animation: "pulse 8s ease-in-out infinite",
        }}
      />

      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
          textAlign: theme.pages.home.hero.textAlign as any,
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(10px)",
            padding: "0.5rem 1.25rem",
            borderRadius: "100px",
            fontSize: theme.visuals.typography.sizes.small,
            fontWeight: theme.visuals.typography.weights.medium,
            marginBottom: "2rem",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <span>✨</span>
          <span>New Arrivals Every Week</span>
        </div>

        <h1
          style={{
            fontSize: theme.visuals.typography.sizes.title,
            fontWeight: theme.visuals.typography.weights.bold,
            marginBottom: "1.5rem",
            lineHeight: "1.1",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            fontFamily: theme.visuals.typography.fonts.heading,
          }}
        >
          {theme.content.home.heroTitle}
        </h1>
        <p
          style={{
            fontSize: theme.visuals.typography.sizes.subtitle,
            marginBottom: "3rem",
            maxWidth: "700px",
            margin: "0 auto 3rem",
            opacity: 0.95,
            lineHeight: "1.6",
            fontFamily: theme.visuals.typography.fonts.body,
            fontWeight: theme.visuals.typography.weights.normal,
          }}
        >
          {theme.content.home.heroDescription}
        </p>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href={`/${storeName}/preview/shop`}>
            <button
              style={{
                padding: theme.components.button.sizes.large.padding,
                fontSize: theme.components.button.sizes.large.fontSize,
                background: theme.visuals.colors.text.inverse,
                color: theme.visuals.colors.brand.primary,
                border: "none",
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.semibold,
                cursor: "pointer",
                transition: theme.visuals.effects.transitions.normal,
                boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.2)";
              }}
            >
              Shop Now →
            </button>
          </Link>
          <Link href={`/${storeName}/preview/categories`}>
            <button
              style={{
                padding: theme.components.button.sizes.large.padding,
                fontSize: theme.components.button.sizes.large.fontSize,
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                color: theme.visuals.colors.text.inverse,
                border: `2px solid rgba(255, 255, 255, 0.3)`,
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.semibold,
                cursor: "pointer",
                transition: theme.visuals.effects.transitions.normal,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.5)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Browse Categories
            </button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>
    </section>
  );
}