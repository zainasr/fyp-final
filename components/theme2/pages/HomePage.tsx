// theme2/pages/HomePage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { theme2Config } from '../config/theme2Config';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import CategoryCardSkeleton from '@/components/CategoryCardSkeleton';
import Button from '@/components/Button';

export default function HomePage() {
  const { theme, loading, error } = usePreviewTheme();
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
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          color: theme2Config.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme2Config.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme2Config.visuals.colors.brand.primary}`,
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
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme2Config.components.card.padding,
          backgroundColor: theme2Config.visuals.colors.background.main,
          borderRadius: theme2Config.visuals.effects.radius.large,
          boxShadow: theme2Config.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme2Config.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme2Config.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme2Config.visuals.colors.text.secondary,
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
        height: theme2Config.pages.home.hero.height,
        background: `linear-gradient(rgba(26,26,26,0.7), rgba(26,26,26,0.7)), url('/images/hero-bg.jpg') center/cover no-repeat`,
        position: 'relative',
        color: theme2Config.visuals.colors.text.inverse,
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          <div style={{
            maxWidth: '600px'
          }}>
            <h1 style={{
              fontSize: theme2Config.visuals.typography.sizes.title,
              fontWeight: theme2Config.visuals.typography.weights.bold,
              marginBottom: '2rem'
            }}>
              {theme2Config.content.home.heroTitle}
            </h1>
            <p style={{
              fontSize: theme2Config.visuals.typography.sizes.subtitle,
              marginBottom: '3rem'
            }}>
              {theme2Config.content.home.heroDescription}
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
        padding: theme2Config.layout.section.padding.top,
        background: theme2Config.visuals.colors.background.alt
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          <h2 style={{
            fontSize: theme2Config.visuals.typography.sizes.heading,
            textAlign: 'center',
            marginBottom: '3rem'
          }}>Shop by Category</h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme2Config.layout.grid.gap
          }}>
            {dataLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <CategoryCardSkeleton key={index} />
              ))
            ) : (
              categories.slice(0, 3).map((category, index) => (
                <Link key={category.id} href={`/${storeName}/preview/shop?category=${category.name}`}>
                  <div style={{
                    background: theme2Config.components.card.background,
                    padding: theme2Config.components.card.padding,
                    borderRadius: theme2Config.visuals.effects.radius.medium,
                    textAlign: 'center',
                    transition: theme2Config.visuals.effects.transitions.normal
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
        padding: theme2Config.layout.section.padding.top,
        background: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          <h2 style={{
            fontSize: theme2Config.visuals.typography.sizes.heading,
            textAlign: 'center',
            marginBottom: '3rem'
          }}>Featured Products</h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme2Config.layout.grid.gap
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
        padding: theme2Config.layout.section.padding.top,
        background: theme2Config.visuals.colors.background.dark,
        color: theme2Config.visuals.colors.text.inverse
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme2Config.content.home.statsCustomers}
            </div>
            <p>{theme2Config.content.home.statsCustomersLabel}</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme2Config.content.home.statsProducts}
            </div>
            <p>{theme2Config.content.home.statsProductsLabel}</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {theme2Config.content.home.statsCountries}
            </div>
            <p>{theme2Config.content.home.statsCountriesLabel}</p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section style={{
        padding: theme2Config.pages.home.brandStory.padding,
        background: theme2Config.pages.home.brandStory.background,
        textAlign: theme2Config.pages.home.brandStory.textAlign as any
      }}>
        <div style={{
          maxWidth: theme2Config.pages.home.brandStory.content.maxWidth,
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: theme2Config.pages.home.brandStory.title.fontSize,
            color: theme2Config.pages.home.brandStory.title.color,
            marginBottom: theme2Config.pages.home.brandStory.title.marginBottom
          }}>{theme2Config.content.home.brandStoryTitle}</h2>
          
          <p style={{
            fontSize: theme2Config.pages.home.brandStory.content.fontSize,
            lineHeight: theme2Config.pages.home.brandStory.content.lineHeight,
            marginBottom: '3rem'
          }}>{theme2Config.content.home.brandStoryText}</p>
        </div>
      </section>
    </div>
  );
}