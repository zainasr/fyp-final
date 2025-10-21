// theme2/pages/CategoriesPage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import Button from '@/components/Button';
import CategoryCardSkeleton from '@/components/CategoryCardSkeleton';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import ProductCard from '@/components/ProductCard';

export default function CategoriesPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as import('../types/styles').Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // States
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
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
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        // Fetch all products
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products`);
        const productsData = await productsResponse.json();
        
        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }
        setCategoriesLoading(false);
        
        if (productsData.success) {
          setProducts(productsData.products);
        }
        setProductsLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch data');
        setCategoriesLoading(false);
        setProductsLoading(false);
      }
    };
    
    fetchData();
  }, [storeName]);

  // Helper function to get products by category
  const getProductsByCategory = (categoryName: string) => {
    return products.filter(product => product.category_name === categoryName);
  };

  // Loading state
  if (loading) {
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
          color: theme.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme.visuals.colors.brand.primary}`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading categories...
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
          <Link href={`/${storeName}/preview`}>
            <Button variant="primary" size="large">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme.visuals.colors.background.main,
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      <section style={{
        background: theme.visuals.colors.background.dark,
        color: theme.visuals.colors.text.inverse,
        padding: theme.layout.section.padding.top,
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding,
          position: 'relative',
          zIndex: 1
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            marginBottom: '1.5rem'
          }}>
            {theme.content.categories.pageTitle}
          </h1>
          <p style={{
            fontSize: theme.visuals.typography.sizes.subtitle,
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            {theme.content.categories.pageDescription}
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section style={{
        padding: theme.layout.section.padding.top,
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${theme.pages.categories.grid.columns}, 1fr)`,
            gap: theme.pages.categories.grid.gap
          }}>
            {categoriesLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <CategoryCardSkeleton key={index} />
              ))
            ) : (
              categories.map((category, index) => (
                <Link 
                  key={category.id} 
                  href={`/${storeName}/preview/shop?category=${encodeURIComponent(category.name)}`}
                >
                  <div style={{
                    position: 'relative',
                    borderRadius: theme.visuals.effects.radius.large,
                    overflow: 'hidden',
                    aspectRatio: theme.pages.categories.card.ratio,
                    cursor: 'pointer'
                  }}>
                    {/* Category Image */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: category.image 
                        ? `url(${category.image}) center/cover no-repeat`
                        : theme.visuals.colors.background.alt
                    }}></div>

                    {/* Overlay */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: theme.pages.categories.card.overlay
                    }}></div>

                    {/* Content */}
                    <div style={{
                      position: 'relative',
                      zIndex: 2,
                      padding: theme.components.card.padding,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      color: theme.visuals.colors.text.inverse
                    }}>
                      <h3 style={{
                        fontSize: theme.visuals.typography.sizes.heading,
                        marginBottom: '0.5rem'
                      }}>
                        {category.name}
                      </h3>
                      <p style={{
                        fontSize: theme.visuals.typography.sizes.body,
                        marginBottom: '1rem',
                        opacity: 0.9
                      }}>
                        {category.description}
                      </p>
                      <div style={{
                        fontSize: theme.visuals.typography.sizes.small,
                        opacity: 0.8
                      }}>
                        {getProductsByCategory(category.name).length} Products
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Products by Category */}
      {categories.map((category) => {
        const categoryProducts = getProductsByCategory(category.name).slice(0, 3);
        if (categoryProducts.length === 0) return null;

        return (
          <section 
            key={category.id}
            style={{
              padding: theme.layout.section.padding.top,
              backgroundColor: theme.visuals.colors.background.alt
            }}
          >
            <div style={{
              maxWidth: theme.layout.container.maxWidth,
              margin: '0 auto',
              padding: theme.layout.container.padding
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <h2 style={{
                  fontSize: theme.visuals.typography.sizes.heading,
                  color: theme.visuals.colors.text.primary
                }}>
                  Featured in {category.name}
                </h2>
                <Link href={`/${storeName}/preview/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button variant="outline" size="medium">
                    View All
                  </Button>
                </Link>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: theme.layout.grid.gap
              }}>
                {productsLoading ? (
                  Array.from({ length: 3 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                  ))
                ) : (
                  categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA Section */}
      <section style={{
        padding: theme.layout.section.padding.top,
        backgroundColor: theme.visuals.colors.background.main,
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <h2 style={{
            fontSize: theme.visuals.typography.sizes.heading,
            color: theme.visuals.colors.text.primary,
            marginBottom: '1rem'
          }}>
            {theme.content.categories.ctaTitle}
          </h2>
          <p style={{
            color: theme.visuals.colors.text.secondary,
            marginBottom: '2rem'
          }}>
            {theme.content.categories.ctaDescription}
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href={`/${storeName}/preview/shop`}>
              <Button variant="primary" size="large">
                Browse All Products
              </Button>
            </Link>
            <Link href={`/${storeName}/preview`}>
              <Button variant="outline" size="large">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}