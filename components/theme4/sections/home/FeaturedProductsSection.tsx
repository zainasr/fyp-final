// components/theme4/sections/home/FeaturedProductsSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";
import Theme4ProductCard from "../shared/ProductCard";
import Theme4ProductCardSkeleton from "../shared/ProductCardSkeleton";

interface FeaturedProductsSectionProps {
  theme: Theme4;
  storeName: string;
  featuredProducts: any[];
  dataLoading: boolean;
}

export default function FeaturedProductsSection({
  theme,
  storeName,
  featuredProducts,
  dataLoading,
}: FeaturedProductsSectionProps) {
  const config = theme.pages.home.featuredProducts;

  return (
    <section
      style={{
        padding: config.padding,
        background: config.background,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "300px",
          height: "300px",
          background: `radial-gradient(circle, ${theme.visuals.colors.brand.primary}15, transparent)`,
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-150px",
          left: "-150px",
          width: "400px",
          height: "400px",
          background: `radial-gradient(circle, ${theme.visuals.colors.brand.accent}10, transparent)`,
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
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: config.badge.background,
              color: config.badge.color,
              padding: "0.5rem 1.25rem",
              borderRadius: "100px",
              fontSize: theme.visuals.typography.sizes.small,
              fontWeight: theme.visuals.typography.weights.semibold,
              marginBottom: "1rem",
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            {config.badge.text}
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
            {config.title}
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
            {config.subtitle}
          </p>
        </div>

        {/* Products Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(auto-fit, minmax(280px, 1fr))`,
            gap: config.grid.gap,
            marginBottom: "3rem",
          }}
        >
          {dataLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <Theme4ProductCardSkeleton key={index} theme={theme} />
              ))
            : featuredProducts.map((product) => (
                <Theme4ProductCard
                  key={product.id}
                  product={product}
                  theme={theme}
                />
              ))}
        </div>

        {/* View All Button */}
        {featuredProducts.length > 0 && (
          <div style={{ textAlign: "center" }}>
            <Link href={`/${storeName}/preview/shop`}>
              <button
                style={{
                  padding: theme.components.button.sizes.large.padding,
                  fontSize: theme.components.button.sizes.large.fontSize,
                  background: theme.components.button.variants.primary.background,
                  color: theme.components.button.variants.primary.color,
                  border: "none",
                  borderRadius: theme.visuals.effects.radius.medium,
                  fontWeight: theme.visuals.typography.weights.semibold,
                  cursor: "pointer",
                  transition: theme.visuals.effects.transitions.normal,
                  boxShadow: theme.visuals.effects.shadows.medium,
                  fontFamily: theme.visuals.typography.fonts.body,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    theme.components.button.variants.primary.hover;
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    theme.visuals.effects.shadows.large;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    theme.components.button.variants.primary.background;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    theme.visuals.effects.shadows.medium;
                }}
              >
                <span>View All Products</span>
                <span style={{ fontSize: "1.25rem" }}>→</span>
              </button>
            </Link>
          </div>
        )}

        {/* Empty State */}
        {!dataLoading && featuredProducts.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 2rem",
              background: theme.visuals.colors.background.alt,
              borderRadius: theme.visuals.effects.radius.large,
            }}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📦</div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: theme.visuals.typography.weights.semibold,
                color: theme.visuals.colors.text.primary,
                marginBottom: "0.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              No Featured Products Yet
            </h3>
            <p
              style={{
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              Check back soon for our handpicked selection
            </p>
          </div>
        )}
      </div>
    </section>
  );
}