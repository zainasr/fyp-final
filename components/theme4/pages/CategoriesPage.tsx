// components/theme4/pages/CategoriesPage.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../types/styles";

// Import shared components
import LoadingSpinner from "../sections/shared/LoadingSpinner";
import ErrorDisplay from "../sections/shared/ErrorDisplay";
import Topbar from "../sections/shared/Topbar";
import FontLoader from "../sections/shared/FontLoader";
import Theme4ProductCard from "../sections/shared/ProductCard";
import Theme4ProductCardSkeleton from "../sections/shared/ProductCardSkeleton";

export default function CategoriesPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const params = useParams();
  const storeName = params.storename as string;

  // Validate Theme4 structure
  const isValidTheme4 = !!(
    theme?.pages?.categories &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.categories &&
    theme?.layout
  );

  // States
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;

      try {
        setCategoriesLoading(true);
        setProductsLoading(true);

        // Fetch categories
        const categoriesResponse = await fetch(
          `/api/stores/by-name/${storeName}/categories`
        );
        const categoriesData = await categoriesResponse.json();

        // Fetch all products
        const productsResponse = await fetch(
          `/api/stores/by-name/${storeName}/products`
        );
        const productsData = await productsResponse.json();

        if (categoriesData.success) {
          setCategories(categoriesData.categories);
          if (categoriesData.categories.length > 0) {
            setSelectedCategory(categoriesData.categories[0].name);
          }
        }
        setCategoriesLoading(false);

        if (productsData.success) {
          setProducts(productsData.products);
        }
        setProductsLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setDataError(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
        setCategoriesLoading(false);
        setProductsLoading(false);
      }
    };

    fetchData();
  }, [storeName]);

  // Helper function to get products by category
  const getProductsByCategory = (categoryName: string) => {
    return products.filter((product) => product.category_name === categoryName);
  };

  const getCategoryImages = () => {
    const images = theme.pages.home.trendingCategories.categoryImages;
    return images;
  };

  // Loading state
  if (loading) {
    return (
      <div>
        <FontLoader />
        <LoadingSpinner theme={theme} />
      </div>
    );
  }

  // Error state
  if (error || dataError) {
    return (
      <div>
        <FontLoader />
        <ErrorDisplay theme={theme} error={error || dataError || ""} />
      </div>
    );
  }

  // Validate theme structure
  if (!isValidTheme4) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f8f9fa",
        fontFamily: "Inter, sans-serif"
      }}>
        <div style={{
          textAlign: "center",
          padding: "2rem",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
        }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#dc3545" }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ color: "#666" }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
      </div>
    );
  }

  const categoryImages = getCategoryImages();

  return (
    <div>
      <FontLoader />
      <div
        style={{
          backgroundColor: theme?.visuals?.colors?.background?.main || "#FFFFFF",
          fontFamily: theme?.visuals?.typography?.fonts?.body || "sans-serif",
          minHeight: "100vh",
        }}
      >
        <Topbar theme={theme} storeName={storeName} />

        {/* Simple Header */}
        <div
          style={{
            padding: theme.pages.categories.header.padding,
            background: theme.pages.categories.header.background,
            borderBottom: `1px solid ${theme.visuals.colors.background.alt}`,
          }}
        >
          <div
            style={{
              maxWidth: theme.layout.container.maxWidth,
              margin: "0 auto",
              padding: theme.layout.container.padding,
            }}
          >
            <h1
              style={{
                fontSize: theme.pages.categories.header.title.fontSize,
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.pages.categories.header.title.color,
                marginBottom: theme.pages.categories.header.title.marginBottom,
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              {theme.content.categories.pageTitle}
            </h1>
            <p
              style={{
                fontSize: theme.pages.categories.header.subtitle.fontSize,
                color: theme.pages.categories.header.subtitle.color,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              {theme.content.categories.pageDescription}
            </p>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div
          style={{
            maxWidth: theme.layout.container.maxWidth,
            margin: "0 auto",
            padding: theme.layout.container.padding,
            paddingTop: "2rem",
          }}
        >
          <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            {/* Left Sidebar - Category List */}
            <aside
              style={{
                width: theme.pages.categories.sidebar.width,
                background: theme.pages.categories.sidebar.background,
                padding: theme.pages.categories.sidebar.padding,
                borderRadius: theme.visuals.effects.radius.large,
                position: "sticky",
                top: "1rem",
                boxShadow: theme.visuals.effects.shadows.small,
              }}
            >
              <h3
                style={{
                  fontSize: theme.pages.categories.sidebar.title.fontSize,
                  fontWeight: theme.visuals.typography.weights.bold,
                  color: theme.visuals.colors.text.primary,
                  marginBottom: theme.pages.categories.sidebar.title.marginBottom,
                  fontFamily: theme.visuals.typography.fonts.heading,
                }}
              >
                Categories
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {categoriesLoading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      style={{
                        height: "48px",
                        background: theme.visuals.colors.background.main,
                        borderRadius: theme.visuals.effects.radius.medium,
                        animation: "pulse 1.5s ease-in-out infinite",
                      }}
                    />
                  ))
                ) : (
                  categories.map((category) => {
                    const productCount = getProductsByCategory(category.name).length;
                    const isSelected = selectedCategory === category.name;

                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.name)}
                        style={{
                          padding: "0.875rem 1rem",
                          background: isSelected
                            ? theme.visuals.colors.brand.primary
                            : theme.visuals.colors.background.main,
                          color: isSelected
                            ? theme.visuals.colors.text.inverse
                            : theme.visuals.colors.text.primary,
                          border: `2px solid ${
                            isSelected
                              ? theme.visuals.colors.brand.primary
                              : theme.visuals.colors.background.alt
                          }`,
                          borderRadius: theme.visuals.effects.radius.medium,
                          fontSize: theme.visuals.typography.sizes.small,
                          fontWeight: isSelected
                            ? theme.visuals.typography.weights.semibold
                            : theme.visuals.typography.weights.medium,
                          cursor: "pointer",
                          transition: theme.visuals.effects.transitions.fast,
                          textAlign: "left",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontFamily: theme.visuals.typography.fonts.body,
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = "#F1F5F9";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background =
                              theme.visuals.colors.background.main;
                          }
                        }}
                      >
                        <span>{category.name}</span>
                        <span
                          style={{
                            fontSize: theme.visuals.typography.sizes.small,
                            opacity: isSelected ? 1 : 0.6,
                          }}
                        >
                          {productCount}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* View All Button */}
              <Link href={`/${storeName}/preview/shop`}>
                <button
                  style={{
                    marginTop: "1rem",
                    width: "100%",
                    padding: "0.875rem 1rem",
                    background: "transparent",
                    color: theme.visuals.colors.brand.primary,
                    border: `2px solid ${theme.visuals.colors.brand.primary}`,
                    borderRadius: theme.visuals.effects.radius.medium,
                    fontSize: theme.visuals.typography.sizes.small,
                    fontWeight: theme.visuals.typography.weights.semibold,
                    cursor: "pointer",
                    transition: theme.visuals.effects.transitions.fast,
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
                  View All Products →
                </button>
              </Link>
            </aside>

            {/* Right Main Content - Category Display */}
            <div style={{ flex: 1 }}>
              {selectedCategory && (
                <>
                  {/* Category Hero Card */}
                  <Link
                    href={`/${storeName}/preview/shop?category=${encodeURIComponent(
                      selectedCategory
                    )}`}
                  >
                    <div
                      style={{
                        position: "relative",
                        height: theme.pages.categories.card.height,
                        borderRadius: theme.visuals.effects.radius.large,
                        overflow: "hidden",
                        marginBottom: "2rem",
                        cursor: "pointer",
                        boxShadow: theme.visuals.effects.shadows.medium,
                        transition: theme.visuals.effects.transitions.normal,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.02)";
                        e.currentTarget.style.boxShadow =
                          theme.visuals.effects.shadows.large;
                        const overlay = e.currentTarget.querySelector(
                          ".category-overlay"
                        ) as HTMLElement;
                        if (overlay) {
                          overlay.style.background =
                            theme.pages.categories.card.hoverOverlay;
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          theme.visuals.effects.shadows.medium;
                        const overlay = e.currentTarget.querySelector(
                          ".category-overlay"
                        ) as HTMLElement;
                        if (overlay) {
                          overlay.style.background =
                            theme.pages.categories.card.overlay;
                        }
                      }}
                    >
                      {/* Background Image */}
                      <img
                        src={
                          categoryImages[selectedCategory] ||
                          categoryImages.default
                        }
                        alt={selectedCategory}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />

                      {/* Overlay */}
                      <div
                        className="category-overlay"
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: theme.pages.categories.card.overlay,
                          transition: theme.visuals.effects.transitions.normal,
                        }}
                      />

                      {/* Content */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          padding: "2rem",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                          color: theme.visuals.colors.text.inverse,
                        }}
                      >
                        <h2
                          style={{
                            fontSize: "2rem",
                            fontWeight: theme.visuals.typography.weights.bold,
                            marginBottom: "0.5rem",
                            fontFamily: theme.visuals.typography.fonts.heading,
                          }}
                        >
                          {selectedCategory}
                        </h2>
                        <p
                          style={{
                            fontSize: theme.visuals.typography.sizes.body,
                            marginBottom: "1rem",
                            opacity: 0.95,
                          }}
                        >
                          {categories.find((c) => c.name === selectedCategory)
                            ?.description || "Explore this collection"}
                        </p>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            padding: "0.75rem 1.5rem",
                            background: "rgba(255,255,255,0.2)",
                            backdropFilter: "blur(10px)",
                            borderRadius: theme.visuals.effects.radius.medium,
                            fontSize: theme.visuals.typography.sizes.body,
                            fontWeight: theme.visuals.typography.weights.semibold,
                            width: "fit-content",
                          }}
                        >
                          <span>
                            {getProductsByCategory(selectedCategory).length}{" "}
                            Products
                          </span>
                          <span>→</span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Products Grid */}
                  <div>
                    <h3
                      style={{
                        fontSize: theme.pages.categories.featuredSection.title
                          .fontSize,
                        fontWeight: theme.visuals.typography.weights.bold,
                        color: theme.visuals.colors.text.primary,
                        marginBottom:
                          theme.pages.categories.featuredSection.title
                            .marginBottom,
                        fontFamily: theme.visuals.typography.fonts.heading,
                      }}
                    >
                      Products in {selectedCategory}
                    </h3>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                        gap: theme.pages.categories.grid.gap,
                      }}
                    >
                      {productsLoading ? (
                        Array.from({ length: 6 }).map((_, index) => (
                          <Theme4ProductCardSkeleton key={index} theme={theme} />
                        ))
                      ) : getProductsByCategory(selectedCategory).length > 0 ? (
                        getProductsByCategory(selectedCategory).map((product) => (
                          <Theme4ProductCard
                            key={product.id}
                            product={product}
                            theme={theme}
                          />
                        ))
                      ) : (
                        <div
                          style={{
                            gridColumn: "1 / -1",
                            textAlign: "center",
                            padding: "3rem",
                            background: theme.visuals.colors.background.alt,
                            borderRadius: theme.visuals.effects.radius.large,
                          }}
                        >
                          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                            📦
                          </div>
                          <h4
                            style={{
                              fontSize: theme.visuals.typography.sizes.heading,
                              color: theme.visuals.colors.text.primary,
                              marginBottom: "0.5rem",
                              fontFamily: theme.visuals.typography.fonts.heading,
                            }}
                          >
                            No products in this category yet
                          </h4>
                          <p
                            style={{
                              color: theme.visuals.colors.text.secondary,
                              fontFamily: theme.visuals.typography.fonts.body,
                            }}
                          >
                            Check back soon for new arrivals
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}