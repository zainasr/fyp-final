// theme2/pages/HomePage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import CategoryCardSkeleton from '@/components/CategoryCardSkeleton';
import Button from '@/components/Button';

export default function HomePage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as import('../types/styles').Theme2;
  const params = useParams();
  const storeName = params.storename as string;
  
  // States
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;
      
      try {
        setDataLoading(true);
        
        // Fetch categories
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        // Fetch featured products (limit to 6)
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products?featured=true&limit=6`);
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
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF'
      }}>
        <div style={{
          textAlign: 'center',
          color: '#666666'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #C9A87D',
            borderTop: '4px solid #1A1A1A',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading store theme...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Error state
  if (error || dataError) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme.components.card.padding,
          backgroundColor: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          boxShadow: theme.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme.visuals.colors.text.secondary,
            marginBottom: '1.5rem'
          }}>{error || dataError}</p>
          <Link href="/create-store">
            <Button variant="primary" size="large">
              Create Theme
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        height: theme.pages.home.hero.height,
        background: `linear-gradient(rgba(26,26,26,0.7), rgba(26,26,26,0.7)), url('/images/hero-bg.jpg') center/cover no-repeat`,
        position: 'relative',
        color: theme.visuals.colors.text.inverse,
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <div style={{
            maxWidth: '600px'
          }}>
            <h1 style={{
              fontSize: theme.visuals.typography.sizes.title,
              fontWeight: theme.visuals.typography.weights.bold,
              marginBottom: '2rem'
            }}>
              {theme.content.home.heroTitle}
            </h1>
            <p style={{
              fontSize: theme.visuals.typography.sizes.subtitle,
              marginBottom: '3rem'
            }}>
              {theme.content.home.heroDescription}
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <Link href={`/${storeName}/preview/shop`}>
                <Button variant="primary" size="large">
                  Shop Now
                </Button>
              </Link>
              <Link href={`/${storeName}/preview/categories`}>
                <Button variant="outline" size="large">
                  Browse Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{
        padding: theme.layout.section.padding.top,
        background: theme.visuals.colors.background.alt
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <h2 style={{
            fontSize: theme.visuals.typography.sizes.heading,
            textAlign: 'center',
            marginBottom: '3rem'
          }}>Shop by Category</h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme.layout.grid.gap
          }}>
            {dataLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <CategoryCardSkeleton key={index} />
              ))
            ) : (
              categories.slice(0, 3).map((category, index) => (
                <Link key={category.id} href={`/${storeName}/preview/shop?category=${category.name}`}>
                  <div style={{
                    background: theme.components.card.background,
                    padding: theme.components.card.padding,
                    borderRadius: theme.visuals.effects.radius.medium,
                    textAlign: 'center',
                    transition: theme.visuals.effects.transitions.normal
                  }}>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{
        padding: theme.layout.section.padding.top,
        background: theme.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <h2 style={{
            fontSize: theme.visuals.typography.sizes.heading,
            textAlign: 'center',
            marginBottom: '3rem'
          }}>Featured Products</h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme.layout.grid.gap
          }}>
            {dataLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: theme.layout.section.padding.top,
        background: theme.visuals.colors.background.dark,
        color: theme.visuals.colors.text.inverse
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme.content.home.statsCustomers}
            </div>
            <p>{theme.content.home.statsCustomersLabel}</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme.content.home.statsProducts}
            </div>
            <p>{theme.content.home.statsProductsLabel}</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme.content.home.statsCountries}
            </div>
            <p>{theme.content.home.statsCountriesLabel}</p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section style={{
        padding: theme.pages.home.brandStory.padding,
        background: theme.pages.home.brandStory.background,
        textAlign: theme.pages.home.brandStory.textAlign as any
      }}>
        <div style={{
          maxWidth: theme.pages.home.brandStory.content.maxWidth,
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: theme.pages.home.brandStory.title.fontSize,
            color: theme.pages.home.brandStory.title.color,
            marginBottom: theme.pages.home.brandStory.title.marginBottom
          }}>{theme.content.home.brandStoryTitle}</h2>
          
          <p style={{
            fontSize: theme.pages.home.brandStory.content.fontSize,
            lineHeight: theme.pages.home.brandStory.content.lineHeight,
            marginBottom: '3rem'
          }}>{theme.content.home.brandStoryText}</p>
        </div>
      </section>
    </div>
  );
}