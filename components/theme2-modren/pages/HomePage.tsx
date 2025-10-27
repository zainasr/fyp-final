// theme2-modern/pages/HomePage.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { Theme2 } from '../types/styles';

// Section imports
import HeroSection from '../sections/home/HeroSection';


// Shared components
import LoadingSpinner from '../sections/shared/LoadingSpinner';
import ErrorDisplay from '../sections/shared/ErrorDisplay';
import CategoryShowcaseSection from '../sections/home/CategoryShowcaseSection';
import FeaturedProductsSection from '../sections/home/FeaturedProductsSection';
import BrandStorySection from '../sections/home/BrandStorySection';
import TestimonialsSection from '../sections/home/TestimonialsSection';
import USPSection from '../sections/home/USPSection';
import StatsSection from '../sections/home/StatSection';

export default function HomePage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as unknown as Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // States
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Validate Theme2 structure
  const isValidTheme = !!(
    theme?.pages?.home &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.home &&
    theme?.layout
  );

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;

      try {
        setDataLoading(true);

        const [categoriesResponse, productsResponse] = await Promise.all([
          fetch(`/api/stores/by-name/${storeName}/categories`),
          fetch(`/api/stores/by-name/${storeName}/products?featured=true&limit=8`)
        ]);

        const categoriesData = await categoriesResponse.json();
        const productsData = await productsResponse.json();

        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }

        if (productsData.success) {
          setFeaturedProducts(productsData.products);
        }

        setDataLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch data');
        setDataLoading(false);
      }
    };

    fetchData();
  }, [storeName]);

  // Loading state
  if (loading) {
    return <LoadingSpinner theme={theme} />;
  }

  // Error state
  if (error || dataError) {
    return <ErrorDisplay theme={theme} error={error || dataError || ''} storeName={storeName} />;
  }

  // Invalid theme
  if (!isValidTheme) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        padding: '1rem'
      }}>
        <div style={{
          textAlign: 'center',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          maxWidth: '500px'
        }}>
          <h1 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
            marginBottom: '1rem', 
            color: '#dc3545' 
          }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ 
            color: '#666', 
            fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)' 
          }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme.visuals.colors.background.main,
      fontFamily: theme.visuals.typography.fonts.body
    }}>
      <HeroSection theme={theme} storeName={storeName} />
      <CategoryShowcaseSection 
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
      <BrandStorySection theme={theme} storeName={storeName} />
      <TestimonialsSection theme={theme} />
      <StatsSection theme={theme} />
      <USPSection theme={theme} />
    </div>
  );
}