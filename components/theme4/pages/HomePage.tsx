// components/theme4/pages/HomePage.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../types/styles";

// Import modular sections
import HeroSection from "../sections/home/HeroSection";
import FeaturesBarSection from "../sections/home/FeaturesBarSection";
import FeaturedProductsSection from "../sections/home/FeaturedProductsSection"
import BrandStorySection from "../sections/home/BrandStorySection";
import TrendingCategoriesSection from "../sections/home/TrendingCategoriesSection";
import YoutubeVideoSection from "../sections/home/YoutubeVideoSection";


// Import shared components
import LoadingSpinner from "../sections/shared/LoadingSpinner";
import ErrorDisplay from "../sections/shared/ErrorDisplay";
import Topbar from "../sections/shared/Topbar";
import FontLoader from "../sections/shared/FontLoader";

export default function HomePage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const params = useParams();
  const storeName = params.storename as string;

  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;

      try {
        setDataLoading(true);

        const categoriesResponse = await fetch(
          `/api/stores/by-name/${storeName}/categories`
        );
        const categoriesData = await categoriesResponse.json();

        const productsResponse = await fetch(
          `/api/stores/by-name/${storeName}/products?featured=true&limit=8`
        );
        const productsData = await productsResponse.json();

        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }

        if (productsData.success) {
          setFeaturedProducts(productsData.products);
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

  if (loading) {
    return (
      <div>
        <FontLoader />
        <LoadingSpinner theme={theme} />
      </div>
    );
  }

  if (error || dataError) {
    return (
      <div>
        <FontLoader />
        <ErrorDisplay theme={theme} error={error || dataError || ""} />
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
        }}
      >
        <Topbar theme={theme} storeName={storeName} />
        <HeroSection theme={theme} storeName={storeName} />
        <FeaturesBarSection theme={theme} />
        <TrendingCategoriesSection
          theme={theme}
          storeName={storeName}
          categories={categories}
          dataLoading={dataLoading}
        />
      
        <FeaturedProductsSection
          theme={theme}
          storeName={storeName}
          featuredProducts={featuredProducts}
          dataLoading={dataLoading}
        />
        <YoutubeVideoSection theme={theme} />  {/* NEW */}
        <BrandStorySection theme={theme} storeName={storeName} />
     
      </div>
    </div>
  );
}