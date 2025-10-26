// components/theme4/pages/ShopPage.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../types/styles";

// Import modular sections
import TopBannerSection from "../sections/shop/TopBannerSection";
import SidebarFiltersSection from "../sections/shop/SidebarFiltersSection";
import ProductsMainSection from "../sections/shop/ProductsMainSection";

// Import shared components
import LoadingSpinner from "../sections/shared/LoadingSpinner";
import ErrorDisplay from "../sections/shared/ErrorDisplay";
import FontLoader from "../sections/shared/FontLoader";

export default function ShopPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const params = useParams();
  const searchParams = useSearchParams();
  const storeName = params.storename as string;
  const categoryParam = searchParams.get("category");

  // Validate Theme4 structure
  const isValidTheme4 = !!(
    theme?.pages?.shop &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.shop &&
    theme?.layout
  );

  // States
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [selectedCategory, setSelectedCategory] = useState(
    categoryParam || "All"
  );
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;

      try {
        setDataLoading(true);

        // Fetch categories
        const categoriesResponse = await fetch(
          `/api/stores/by-name/${storeName}/categories`
        );
        const categoriesData = await categoriesResponse.json();

        // Fetch products
        const productsResponse = await fetch(
          `/api/stores/by-name/${storeName}/products`
        );
        const productsData = await productsResponse.json();

        if (categoriesData.success) {
          const categoryNames = categoriesData.categories.map(
            (cat: any) => cat.name
          );
          setCategories(["All", ...categoryNames]);
        }

        if (productsData.success) {
          setProducts(productsData.products);
          setFilteredProducts(productsData.products);
        }

        setDataLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setDataError(
          err instanceof Error ? err.message : "Failed to fetch data"
        );
        setDataLoading(false);
      }
    };

    fetchData();
  }, [storeName]);

  // Filter and sort functions
  const searchProducts = (query: string) => {
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description?.toLowerCase().includes(query.toLowerCase()) ||
        product.category_name?.toLowerCase().includes(query.toLowerCase())
    );
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    let filtered = query ? searchProducts(query) : products;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category_name === selectedCategory
      );
    }

    setFilteredProducts(sortProducts(filtered, sortBy));
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    let filtered =
      category === "All"
        ? products
        : products.filter((product) => product.category_name === category);

    if (searchQuery) {
      filtered = searchProducts(searchQuery).filter(
        (product) => category === "All" || product.category_name === category
      );
    }

    setFilteredProducts(sortProducts(filtered, sortBy));
  };

  const handleSort = (sortOption: string) => {
    setSortBy(sortOption);
    setFilteredProducts(sortProducts(filteredProducts, sortOption));
  };

  const sortProducts = (productsToSort: any[], sortOption: string) => {
    const sorted = [...productsToSort];

    switch (sortOption) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "name":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "newest":
        return sorted.sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      case "rating":
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return sorted;
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("featured");
    setFilteredProducts(products);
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
        {/* Top Components */}
        <TopBannerSection theme={theme} />

        {/* Breadcrumb */}
        <div
          style={{
            maxWidth: theme.layout.container.maxWidth,
            margin: "0 auto",
            padding: theme.pages.shop.breadcrumb.padding,
          }}
        >
          <div
            style={{
              fontSize: theme.pages.shop.breadcrumb.fontSize,
              color: theme.pages.shop.breadcrumb.color,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            Home {theme.pages.shop.breadcrumb.separator} Shop
            {selectedCategory !== "All" &&
              ` ${theme.pages.shop.breadcrumb.separator} ${selectedCategory}`}
          </div>
        </div>

        {/* Main Two-Column Layout */}
        <div
          style={{
            maxWidth: theme.layout.container.maxWidth,
            margin: "0 auto",
            padding: theme.layout.container.padding,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "2rem",
              alignItems: "flex-start",
            }}
          >
            {/* Left Sidebar - Filters */}
            <SidebarFiltersSection
              theme={theme}
              categories={categories}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onCategoryChange={handleCategoryFilter}
              onSearchChange={handleSearch}
            />

            {/* Right Main Content - Products */}
            <ProductsMainSection
              theme={theme}
              products={filteredProducts}
              dataLoading={dataLoading}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              sortBy={sortBy}
              onSortChange={handleSort}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>
      </div>
    </div>
  );
}