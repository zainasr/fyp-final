// components/theme4/sections/home/TrendingCategoriesSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Theme4 } from "../../types/styles";

interface TrendingCategoriesSectionProps {
  theme: Theme4;
  storeName: string;
  categories: any[];
  dataLoading: boolean;
}

export default function TrendingCategoriesSection({
  theme,
  storeName,
  categories,
  dataLoading,
}: TrendingCategoriesSectionProps) {
  const { trendingCategories } = theme.pages.home;

  // Get image for category from config
  const getCategoryImage = (categoryName: string) => {
    return trendingCategories.categoryImages[categoryName] || trendingCategories.categoryImages.default;
  };

  return (
    <section
      style={{
        padding: trendingCategories.padding,
        background: trendingCategories.background,
      }}
    >
      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.5rem)",
              fontWeight: theme.visuals.typography.weights.bold,
              color: theme.visuals.colors.text.primary,
              marginBottom: "0.75rem",
              fontFamily: theme.visuals.typography.fonts.heading,
            }}
          >
            {trendingCategories.title}
          </h2>
          <p
            style={{
              fontSize: theme.visuals.typography.sizes.body,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            {trendingCategories.subtitle}
          </p>
        </div>

        {/* Categories Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {dataLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  style={{
                    height: trendingCategories.cardHeight,
                    background: theme.visuals.colors.background.alt,
                    borderRadius: theme.visuals.effects.radius.large,
                    animation: "pulse 1.5s ease-in-out infinite",
                  }}
                />
              ))
            : categories.slice(0, 4).map((category, index) => (
                <Link
                  key={category.id || category.name || `category-${index}`}
                  href={`/${storeName}/preview/shop?category=${encodeURIComponent(
                    category.name
                  )}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: trendingCategories.cardHeight,
                      borderRadius: theme.visuals.effects.radius.large,
                      overflow: "hidden",
                      cursor: "pointer",
                      transition: theme.visuals.effects.transitions.normal,
                      boxShadow: theme.visuals.effects.shadows.medium,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-8px)";
                      e.currentTarget.style.boxShadow =
                        theme.visuals.effects.shadows.large;
                      const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                      if (img) img.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        theme.visuals.effects.shadows.medium;
                      const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                      if (img) img.style.transform = "scale(1)";
                    }}
                  >
                    {/* Category Image */}
                    <img
                      src={getCategoryImage(category.name)}
                      alt={category.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: theme.visuals.effects.transitions.slow,
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(30,27,75,0.9) 0%, rgba(30,27,75,0.4) 50%, rgba(30,27,75,0) 100%)",
                      }}
                    />

                    {/* Category Info */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "2rem",
                        color: theme.visuals.colors.text.inverse,
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "1.5rem",
                          fontWeight: theme.visuals.typography.weights.bold,
                          marginBottom: "0.5rem",
                          fontFamily: theme.visuals.typography.fonts.heading,
                        }}
                      >
                        {category.name}
                      </h3>
                      <p
                        style={{
                          fontSize: theme.visuals.typography.sizes.small,
                          opacity: 0.9,
                          marginBottom: "1rem",
                          fontFamily: theme.visuals.typography.fonts.body,
                        }}
                      >
                        {category.description || "Explore trending items"}
                      </p>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: theme.visuals.typography.sizes.small,
                          fontWeight: theme.visuals.typography.weights.semibold,
                          color: theme.visuals.colors.brand.accent,
                        }}
                      >
                        <span>Shop Now</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
        </div>

        {/* View All Button */}
        {categories.length > 4 && (
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href={`/${storeName}/preview/categories`}>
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
                View All Categories →
              </button>
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}