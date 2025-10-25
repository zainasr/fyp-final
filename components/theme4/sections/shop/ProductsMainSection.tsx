// components/theme4/sections/shop/ProductsMainSection.tsx
"use client";

import React, { useState } from "react";
import { Theme4 } from "../../types/styles";
import Theme4ProductCard from "../shared/ProductCard";
import Theme4ProductCardSkeleton from "../shared/ProductCardSkeleton";

interface ProductsMainSectionProps {
  theme: Theme4;
  products: any[];
  dataLoading: boolean;
  selectedCategory: string;
  searchQuery: string;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onClearFilters: () => void;
}

export default function ProductsMainSection({
  theme,
  products,
  dataLoading,
  selectedCategory,
  searchQuery,
  sortBy,
  onSortChange,
  onClearFilters,
}: ProductsMainSectionProps) {
  const { products: productsConfig, emptyState, sortOptions, resultsHeader, viewToggle } = theme.pages.shop;
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div
      style={{
        flex: 1,
        padding: productsConfig.padding,
        background: productsConfig.background,
      }}
    >
      {/* Results Header with View Toggle & Sort */}
      <div
        style={{
          background: resultsHeader.background,
          padding: resultsHeader.padding,
          borderBottom: resultsHeader.borderBottom,
          marginBottom: "2rem",
          borderRadius: theme.visuals.effects.radius.medium,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {/* Results Count */}
          <p
            style={{
              color: theme.visuals.colors.text.secondary,
              fontSize: theme.visuals.typography.sizes.body,
              fontFamily: theme.visuals.typography.fonts.body,
              margin: 0,
            }}
          >
            <strong
              style={{
                color: theme.visuals.colors.text.primary,
                fontWeight: theme.visuals.typography.weights.semibold,
              }}
            >
              {products.length}
            </strong>{" "}
            product{products.length !== 1 ? "s" : ""}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* View Toggle */}
            <div
              style={{
                display: "flex",
                background: theme.visuals.colors.background.alt,
                borderRadius: theme.visuals.effects.radius.small,
                padding: "0.25rem",
              }}
            >
              {viewToggle.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setViewMode(option.value as "grid" | "list")}
                  title={option.label}
                  style={{
                    padding: "0.5rem 1rem",
                    background:
                      viewMode === option.value
                        ? theme.visuals.colors.background.main
                        : "transparent",
                    border: "none",
                    borderRadius: theme.visuals.effects.radius.small,
                    fontSize: "1.125rem",
                    cursor: "pointer",
                    transition: theme.visuals.effects.transitions.fast,
                    color:
                      viewMode === option.value
                        ? theme.visuals.colors.brand.primary
                        : theme.visuals.colors.text.secondary,
                    boxShadow:
                      viewMode === option.value
                        ? theme.visuals.effects.shadows.small
                        : "none",
                  }}
                >
                  {option.icon}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              style={{
                padding: "0.625rem 2.5rem 0.625rem 1rem",
                border: `2px solid ${theme.visuals.colors.background.alt}`,
                borderRadius: theme.visuals.effects.radius.medium,
                fontSize: theme.visuals.typography.sizes.small,
                fontFamily: theme.visuals.typography.fonts.body,
                cursor: "pointer",
                backgroundColor: theme.visuals.colors.background.main,
                color: theme.visuals.colors.text.primary,
                fontWeight: theme.visuals.typography.weights.medium,
                outline: "none",
              }}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Display */}
      {dataLoading ? (
        // Loading Skeletons
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              viewMode === "grid"
                ? "repeat(auto-fit, minmax(280px, 1fr))"
                : "1fr",
            gap: viewMode === "grid" ? productsConfig.grid.gap : productsConfig.list.gap,
          }}
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <Theme4ProductCardSkeleton key={index} theme={theme} />
          ))}
        </div>
      ) : products.length > 0 ? (
        // Products Grid/List
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              viewMode === "grid"
                ? "repeat(auto-fit, minmax(280px, 1fr))"
                : "1fr",
            gap: viewMode === "grid" ? productsConfig.grid.gap : productsConfig.list.gap,
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                display: viewMode === "list" ? "flex" : "block",
                gap: viewMode === "list" ? "1.5rem" : "0",
                background: theme.visuals.colors.background.main,
                borderRadius: theme.visuals.effects.radius.medium,
                overflow: "hidden",
              }}
            >
              {viewMode === "list" ? (
                // List View Layout
                <>
                  <div
                    style={{
                      width: productsConfig.list.imageWidth,
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={product.image || "https://via.placeholder.com/300"}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, padding: "1rem" }}>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: theme.visuals.typography.weights.semibold,
                        color: theme.visuals.colors.text.primary,
                        marginBottom: "0.5rem",
                        fontFamily: theme.visuals.typography.fonts.heading,
                      }}
                    >
                      {product.name}
                    </h3>
                    <p
                      style={{
                        fontSize: theme.visuals.typography.sizes.small,
                        color: theme.visuals.colors.text.secondary,
                        marginBottom: "1rem",
                        fontFamily: theme.visuals.typography.fonts.body,
                      }}
                    >
                      {product.description}
                    </p>
                    <div
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: theme.visuals.typography.weights.bold,
                        color: theme.visuals.colors.brand.primary,
                        fontFamily: theme.visuals.typography.fonts.heading,
                      }}
                    >
                      ${product.price}
                    </div>
                  </div>
                </>
              ) : (
                // Grid View - Use ProductCard Component
                <Theme4ProductCard product={product} theme={theme} />
              )}
            </div>
          ))}
        </div>
      ) : (
        // Empty State
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            background: theme.visuals.colors.background.alt,
            borderRadius: theme.visuals.effects.radius.large,
          }}
        >
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
            {emptyState.icon}
          </div>
          <h3
            style={{
              fontSize: theme.visuals.typography.sizes.heading,
              marginBottom: "1rem",
              color: theme.visuals.colors.text.primary,
              fontWeight: theme.visuals.typography.weights.semibold,
              fontFamily: theme.visuals.typography.fonts.heading,
            }}
          >
            {emptyState.title}
          </h3>
          <p
            style={{
              color: theme.visuals.colors.text.secondary,
              marginBottom: "2rem",
              fontSize: theme.visuals.typography.sizes.body,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            {emptyState.description}
          </p>
          <button
            onClick={onClearFilters}
            style={{
              padding: theme.components.button.sizes.medium.padding,
              fontSize: theme.components.button.sizes.medium.fontSize,
              background: theme.components.button.variants.primary.background,
              color: theme.components.button.variants.primary.color,
              border: "none",
              borderRadius: theme.visuals.effects.radius.medium,
              fontWeight: theme.visuals.typography.weights.semibold,
              cursor: "pointer",
              transition: theme.visuals.effects.transitions.normal,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                theme.components.button.variants.primary.hover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                theme.components.button.variants.primary.background;
            }}
          >
            {emptyState.buttonText}
          </button>
        </div>
      )}

      {/* Back to Top Button */}
      {products.length > 6 && (
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              padding: theme.components.button.sizes.medium.padding,
              fontSize: theme.components.button.sizes.medium.fontSize,
              background: "transparent",
              color: theme.visuals.colors.brand.primary,
              border: `2px solid ${theme.visuals.colors.brand.primary}`,
              borderRadius: theme.visuals.effects.radius.medium,
              fontWeight: theme.visuals.typography.weights.semibold,
              cursor: "pointer",
              transition: theme.visuals.effects.transitions.normal,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                theme.visuals.colors.brand.primary;
              e.currentTarget.style.color = theme.visuals.colors.text.inverse;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = theme.visuals.colors.brand.primary;
            }}
          >
            ↑ Back to Top
          </button>
        </div>
      )}
    </div>
  );
}