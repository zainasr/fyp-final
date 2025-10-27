// theme2-modern/pages/ShopPage.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { Theme2 } from '../types/styles';

// Section imports
import HeroSection from '../sections/shop/HeroSection';
import FiltersSection from '../sections/shop/FiltersSection';
import ProductsGridSection from '../sections/shop/ProductsGridSection';
import FeaturedBannerSection from '../sections/shop/FeaturedBannerSection';

// Shared components
import LoadingSpinner from '../sections/shared/LoadingSpinner';
import ErrorDisplay from '../sections/shared/ErrorDisplay';

export default function ShopPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as unknown as Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // States
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Validate Theme2 structure
  const isValidTheme = !!(
    theme?.pages?.shop &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.shop &&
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
          fetch(`/api/stores/by-name/${storeName}/products`)
        ]);

        const categoriesData = await categoriesResponse.json();
        const productsData = await productsResponse.json();

        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }

        if (productsData.success) {
          setProducts(productsData.products);
          setFilteredProducts(productsData.products);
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

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category_name === selectedCategory);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low-high':
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case 'price-high-low':
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case 'name-az':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        // Keep original order for featured
        break;
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, sortBy]);

  // Scroll to top handler
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
      
      <FiltersSection
        theme={theme}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        dataLoading={dataLoading}
      />

      <ProductsGridSection
        theme={theme}
        storeName={storeName}
        products={filteredProducts}
        dataLoading={dataLoading}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
      />

      <FeaturedBannerSection theme={theme} storeName={storeName} />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: 'clamp(1.5rem, 3vw, 2rem)',
            right: 'clamp(1.5rem, 3vw, 2rem)',
            width: 'clamp(3rem, 6vw, 3.5rem)',
            height: 'clamp(3rem, 6vw, 3.5rem)',
            borderRadius: '50%',
            background: theme.visuals.colors.brand.secondary,
            color: theme.visuals.colors.text.inverse,
            border: 'none',
            boxShadow: theme.visuals.effects.shadows.large,
            cursor: 'pointer',
            transition: theme.visuals.effects.transitions.normal,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
            fontWeight: theme.visuals.typography.weights.bold,
            zIndex: 1000
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
            e.currentTarget.style.background = theme.visuals.colors.brand.accent;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.background = theme.visuals.colors.brand.secondary;
          }}
        >
          ↑
        </button>
      )}
    </div>
  );
}