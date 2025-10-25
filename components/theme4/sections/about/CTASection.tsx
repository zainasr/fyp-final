// components/theme4/sections/about/CTASection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";

interface CTASectionProps {
  theme: Theme4;
  storeName: string;
}

export default function CTASection({ theme, storeName }: CTASectionProps) {
  const { cta } = theme.pages.about;

  return (
    <section
      style={{
        padding: cta.padding,
        background: cta.background,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 50%, rgba(245,158,11,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(124,58,237,0.4) 0%, transparent 50%)",
          animation: "pulse 8s ease-in-out infinite",
        }}
      />

      {/* Decorative shapes */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "8%",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          animation: "float 8s ease-in-out infinite",
          animationDelay: "2s",
        }}
      />

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: theme.layout.container.padding,
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: theme.visuals.typography.weights.bold,
            color: theme.visuals.colors.text.inverse,
            marginBottom: "1.5rem",
            lineHeight: "1.2",
            fontFamily: theme.visuals.typography.fonts.heading,
          }}
        >
          {cta.title}
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "1.25rem",
            color: theme.visuals.colors.text.inverse,
            opacity: 0.95,
            marginBottom: "3rem",
            lineHeight: "1.6",
            fontFamily: theme.visuals.typography.fonts.body,
          }}
        >
          {cta.subtitle}
        </p>

        {/* CTA Button */}
        <Link href={`/${storeName}/preview${cta.buttonLink}`}>
          <button
            style={{
              padding: theme.components.button.sizes.large.padding,
              fontSize: theme.components.button.sizes.large.fontSize,
              background: theme.visuals.colors.text.inverse,
              color: theme.visuals.colors.brand.primary,
              border: "none",
              borderRadius: theme.visuals.effects.radius.medium,
              fontWeight: theme.visuals.typography.weights.bold,
              cursor: "pointer",
              transition: theme.visuals.effects.transitions.normal,
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              fontFamily: theme.visuals.typography.fonts.body,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px) scale(1.05)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
            }}
          >
            <span>{cta.buttonText}</span>
            <span style={{ fontSize: "1.5rem" }}>→</span>
          </button>
        </Link>

        {/* Stats or Social Proof */}
        <div
          style={{
            marginTop: "4rem",
            display: "flex",
            justifyContent: "center",
            gap: "3rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2.5rem",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.inverse,
                marginBottom: "0.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              10K+
            </div>
            <div
              style={{
                fontSize: theme.visuals.typography.sizes.small,
                color: theme.visuals.colors.text.inverse,
                opacity: 0.9,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              Happy Customers
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2.5rem",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.inverse,
                marginBottom: "0.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              4.9/5
            </div>
            <div
              style={{
                fontSize: theme.visuals.typography.sizes.small,
                color: theme.visuals.colors.text.inverse,
                opacity: 0.9,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              Average Rating
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "2.5rem",
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.inverse,
                marginBottom: "0.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              50+
            </div>
            <div
              style={{
                fontSize: theme.visuals.typography.sizes.small,
                color: theme.visuals.colors.text.inverse,
                opacity: 0.9,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              Countries Served
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}