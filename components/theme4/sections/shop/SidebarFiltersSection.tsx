// components/theme4/sections/shop/SidebarFiltersSection.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";

interface SidebarFiltersSectionProps {
  theme: Theme4;
  categories: string[];
  selectedCategory: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (query: string) => void;
}

export default function SidebarFiltersSection({
  theme,
  categories,
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}: SidebarFiltersSectionProps) {
  const { sidebar, trendingCategories } = theme.pages.shop;

  return (
    <aside
      style={{
        width: sidebar.width,
        background: sidebar.background,
        padding: sidebar.padding,
        position: "sticky",
        top: sidebar.top,
        maxHeight: "100vh",
        overflowY: "auto",
        borderRadius: theme.visuals.effects.radius.large,
        boxShadow: theme.visuals.effects.shadows.small,
      }}
    >
      {/* Search */}
      <div style={{ marginBottom: "2rem" }}>
        <h3
          style={{
            fontSize: sidebar.title.fontSize,
            fontWeight: sidebar.title.fontWeight,
            color: sidebar.title.color,
            marginBottom: sidebar.title.marginBottom,
            fontFamily: theme.visuals.typography.fonts.heading,
          }}
        >
          Search
        </h3>
        <input
          type="text"
          placeholder={sidebar.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            border: `2px solid ${theme.visuals.colors.background.alt}`,
            borderRadius: theme.visuals.effects.radius.medium,
            fontSize: theme.visuals.typography.sizes.small,
            fontFamily: theme.visuals.typography.fonts.body,
            outline: "none",
            transition: theme.visuals.effects.transitions.fast,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = theme.visuals.colors.brand.primary;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = theme.visuals.colors.background.alt;
          }}
        />
      </div>

      {/* Categories */}
      <div>
        <h3
          style={{
            fontSize: sidebar.title.fontSize,
            fontWeight: sidebar.title.fontWeight,
            color: sidebar.title.color,
            marginBottom: sidebar.title.marginBottom,
            fontFamily: theme.visuals.typography.fonts.heading,
          }}
        >
          Categories
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: trendingCategories.list.gap }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              style={{
                padding: trendingCategories.list.itemPadding,
                background:
                  selectedCategory === category
                    ? trendingCategories.list.activeBackground
                    : trendingCategories.list.itemBackground,
                color:
                  selectedCategory === category
                    ? trendingCategories.list.activeColor
                    : theme.visuals.colors.text.primary,
                border:
                  selectedCategory === category
                    ? trendingCategories.list.activeBorder
                    : trendingCategories.list.itemBorder,
                borderRadius: trendingCategories.list.itemRadius,
                fontSize: theme.visuals.typography.sizes.small,
                fontWeight:
                  selectedCategory === category
                    ? theme.visuals.typography.weights.semibold
                    : theme.visuals.typography.weights.medium,
                cursor: "pointer",
                transition: theme.visuals.effects.transitions.fast,
                textAlign: "left",
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.background = "#F1F5F9";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.background =
                    trendingCategories.list.itemBackground;
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Decorative gradient at bottom */}
      <div
        style={{
          marginTop: "2rem",
          height: "4px",
          background: `linear-gradient(90deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.accent})`,
          borderRadius: "2px",
        }}
      />
    </aside>
  );
}