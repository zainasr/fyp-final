// components/theme4/sections/shared/LoadingSpinner.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface LoadingSpinnerProps {
  theme: Theme4;
}

export default function LoadingSpinner({ theme }: LoadingSpinnerProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.visuals.colors.background.main,
      }}
    >
      <div
        style={{
          textAlign: "center",
          color: theme.visuals.colors.text.secondary,
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            border: `4px solid ${theme.visuals.colors.background.alt}`,
            borderTop: `4px solid ${theme.visuals.colors.brand.primary}`,
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 1rem",
          }}
        ></div>
        <p style={{ fontSize: theme.visuals.typography.sizes.body }}>
          Loading store...
        </p>
      </div>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}