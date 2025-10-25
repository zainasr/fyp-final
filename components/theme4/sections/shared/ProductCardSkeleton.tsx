// components/theme4/sections/shared/ProductCardSkeleton.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface Theme4ProductCardSkeletonProps {
  theme: Theme4;
}

export default function Theme4ProductCardSkeleton({ theme }: Theme4ProductCardSkeletonProps) {
  return (
    <div
      style={{
        backgroundColor: theme.components.card.background,
        borderRadius: theme.visuals.effects.radius.medium,
        padding: theme.components.card.padding,
        boxShadow: theme.components.card.shadow,
        border: "none",
        overflow: "hidden",
        transition: theme.visuals.effects.transitions.normal,
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Image Skeleton */}
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundColor: "#e2e8f0",
          borderRadius: theme.visuals.effects.radius.medium,
          marginBottom: "1rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "-100%",
            width: "100%",
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            animation: "shimmer 1.5s infinite",
          }}
        />
      </div>

      {/* Content Skeleton */}
      <div style={{ padding: "0.75rem" }}>
        {/* Title Skeleton */}
        <div
          style={{
            height: "20px",
            backgroundColor: "#e2e8f0",
            borderRadius: "4px",
            marginBottom: "0.75rem",
            width: "80%",
          }}
        />

        {/* Description Skeleton */}
        <div
          style={{
            height: "16px",
            backgroundColor: "#e2e8f0",
            borderRadius: "4px",
            marginBottom: "0.75rem",
            width: "100%",
          }}
        />
        <div
          style={{
            height: "16px",
            backgroundColor: "#e2e8f0",
            borderRadius: "4px",
            marginBottom: "1rem",
            width: "60%",
          }}
        />

        {/* Price Skeleton */}
        <div
          style={{
            height: "24px",
            backgroundColor: "#e2e8f0",
            borderRadius: "4px",
            marginBottom: "1rem",
            width: "40%",
          }}
        />

        {/* Button Skeleton */}
        <div
          style={{
            height: "40px",
            backgroundColor: "#e2e8f0",
            borderRadius: theme.visuals.effects.radius.small,
            width: "100%",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  );
}
