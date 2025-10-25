// components/theme4/sections/shared/ErrorDisplay.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";
import Button from "@/components/Button";

interface ErrorDisplayProps {
  theme: Theme4;
  error: string;
}

export default function ErrorDisplay({ theme, error }: ErrorDisplayProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.visuals.colors.background.main,
        padding: theme.layout.container.padding,
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: theme.components.card.padding,
          backgroundColor: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          boxShadow: theme.visuals.effects.shadows.large,
          maxWidth: "500px",
        }}
      >
        <div
          style={{
            width: "64px",
            height: "64px",
            background: theme.visuals.colors.state.error,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.5rem",
            color: theme.visuals.colors.text.inverse,
            fontSize: "2rem",
            fontWeight: theme.visuals.typography.weights.bold,
          }}
        >
          !
        </div>
        <h1
          style={{
            fontSize: theme.visuals.typography.sizes.heading,
            marginBottom: "1rem",
            color: theme.visuals.colors.text.primary,
            fontWeight: theme.visuals.typography.weights.bold,
          }}
        >
          Oops! Something went wrong
        </h1>
        <p
          style={{
            color: theme.visuals.colors.text.secondary,
            marginBottom: "2rem",
            lineHeight: "1.6",
          }}
        >
          {error}
        </p>
        <Link href="/create-store">
          <Button variant="primary" size="large">
            Create New Store
          </Button>
        </Link>
      </div>
    </div>
  );
}