'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import ProductCard from '../ProductCard';
import ProductCardSkeleton from '../ProductCardSkeleton';
import CategoryCardSkeleton from '../CategoryCardSkeleton';
import Button from '../Button';

// Function to detect if we're on a subdomain
function isSubdomain(): boolean {
  if (typeof window === 'undefined') return false;
  const hostname = window.location.hostname;
  const cleanHostname = hostname.replace(/^www\./, '');
  
  // Check if it's the main domain
  if (cleanHostname === 'livewebify.app' || cleanHostname === 'localhost:3000' || cleanHostname === 'localhost') {
    return false;
  }
  
  // Check if it has subdomain structure
  const parts = cleanHostname.split('.');
  return parts.length >= 3;
}

export default function CategoriesPageComponent() {
  const { theme } = usePreviewTheme();
  const router = useRouter();
  const params = useParams();
  const storeName = params.storename as string;
  
  // Set basePath based on whether we're on a subdomain or not
  const basePath = isSubdomain() ? '' : `/${storeName}/preview`;
  
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;
      
      try {
        setCategoriesLoading(true);
        setProductsLoading(true);
        
        // Fetch categories
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }
        setCategoriesLoading(false);
        
        // Fetch all products
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products`);
        const productsData = await productsResponse.json();
        
        if (productsData.success) {
          setProducts(productsData.products);
        }
        setProductsLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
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
  

  
  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#dc2626'
          }}>
            Error Loading Categories
          </h2>
          <p style={{
            color: '#6b7280',
            marginBottom: '2rem',
            fontSize: '1.125rem'
          }}>
            {error}
          </p>
        </div>
      </div>
    );
  }
  
  const getCategoryColor = (index: number) => {
    const colors = [
      '#007bff', '#28a745', '#ffc107', '#dc3545', '#6f42c1', '#fd7e14'
    ];
    return colors[index % colors.length];
  };

  return (
    <div style={{
      padding: theme.pageSection.padding || '2rem',
      backgroundColor: theme.pageSection.backgroundColor || '#f8f9fa',
      background: theme.pageSection.background,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: theme.container.maxWidth || '1200px',
        margin: theme.container.margin || '0 auto'
      }}>
        {/* Page Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: theme.sizing?.spacing?.['3xl'] || '4rem'
        }}>
          <h1 style={{
            fontSize: theme.sizing?.textSizes?.['3xl'] || '3rem',
            fontWeight: theme.sizing?.fontWeights?.bold || 'bold',
            marginBottom: theme.sizing?.spacing?.lg || '1rem',
            color: theme.typography?.color || '#333'
          }}>
            Shop by Categories
          </h1>
          <p style={{
            fontSize: theme.sizing?.textSizes?.lg || '1.125rem',
            color: theme.categoryCard?.descriptionColor || '#666',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: theme.typography?.lineHeight || '1.6'
          }}>
            Browse our carefully curated product categories to find exactly what you're looking for.
          </p>
        </div>
        
        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: theme.sizing.spacing.xl || '2rem',
          marginBottom: theme.sizing?.spacing?.['3xl'] || '4rem'
        }}>          {categoriesLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <CategoryCardSkeleton key={index} />
            ))
          ) : (
            categories.map((category: any, index: number) => {
             const categoryProducts = getProductsByCategory(category.name);
             const categoryColor = getCategoryColor(index);
            
            return (
              <div
                key={category.id}
                style={{
                  backgroundColor: theme.card.backgroundColor || 'white',
                  borderRadius: theme.card.borderRadius || '16px',
                  padding: theme.card.padding || '2rem',
                  boxShadow: theme.card.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)',
                  border: theme.card.border || '1px solid #f0f0f0',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}
                onClick={() => router.push(`${basePath}/shop?category=${encodeURIComponent(category.name)}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = theme.card.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)';
                }}
              >
                {/* Category Image */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: `0 auto ${theme.sizing?.spacing?.lg || '1.5rem'}`,
                  border: `3px solid ${categoryColor}`,
                  backgroundColor: theme.pageSection?.backgroundColor || '#f8f9fa',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {category.image ? (
                    <img 
                      src={category.image}
                      alt={category.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <div style={{
                      fontSize: '2rem',
                      color: categoryColor
                    }}>
                      📦
                    </div>
                  )}
                </div>
                
                {/* Category Info */}
                <h3 style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: theme.sizing.spacing.xs || '0.5rem',
                  color: theme.categoryCard.titleColor || '#333'
                }}>
                  {category.name}
                </h3>
                
                <p style={{
                  color: theme.categoryCard.descriptionColor || '#666',
                  marginBottom: theme.sizing.spacing.lg || '1.5rem',
                  fontSize: theme.sizing.textSizes.sm
                }}>
                  {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} available
                </p>
                
                {/* Browse Button */}
                <Link href={`${basePath}/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button
                    variant="primary"
                    size="medium"
                    styles={{
                      ...theme.button,
                      backgroundColor: categoryColor
                    }}
                  >
                    Browse {category.name}
                  </Button>
                </Link>
              </div>
            );
          })
          )}
        </div>
        
        {/* Featured Products from Each Category */}
        {categories.map((category: any, categoryIndex: number) => {
          const categoryProducts = getProductsByCategory(category.name).slice(0, 3);
          
          if (categoryProducts.length === 0) return null;
          
          return (
            <div key={`featured-${category.name}`} style={{
              marginBottom: theme.sizing?.spacing?.['3xl'] || '4rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: theme.sizing.spacing.xl || '2rem',
                flexWrap: 'wrap',
                gap: theme.sizing.spacing.md
              }}>
                <div>
                  <h2 style={{
                    fontSize: theme.sizing.textSizes['2xl'],
                    fontWeight: theme.sizing.fontWeights.bold,
                    color: theme.typography.color || '#333',
                    marginBottom: theme.sizing.spacing.xs || '0.5rem'
                  }}>
                    Featured in {category.name}
                  </h2>
                  <p style={{
                    color: theme.categoryCard.descriptionColor || '#666',
                    fontSize: theme.sizing.textSizes.base,
                    margin: 0
                  }}>
                    Popular products from this category
                  </p>
                </div>
                
                <Link href={`${basePath}/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button variant="outline" size="medium">
                    View All
                  </Button>
                </Link>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: theme.sizing.spacing.xl || '2rem'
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
          );
        })}
        
        {/* Call to Action */}
        <div style={{
          backgroundColor: theme.card.backgroundColor || 'white',
          borderRadius: theme.card.borderRadius || '16px',
          padding: theme.card.padding || '3rem 2rem',
          textAlign: 'center',
          boxShadow: theme.card.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: theme.card.border || '1px solid #f0f0f0'
        }}>
          <h2 style={{
            fontSize: theme.sizing?.textSizes?.['2xl'] || '2rem',
            fontWeight: theme.sizing?.fontWeights?.bold || 'bold',
            marginBottom: theme.sizing?.spacing?.lg || '1rem',
            color: theme.typography?.color || '#333'
          }}>
            Can't Find What You're Looking For?
          </h2>
          <p style={{
            color: theme.categoryCard?.descriptionColor || '#666',
            marginBottom: theme.sizing?.spacing?.xl || '2rem',
            fontSize: theme.sizing?.textSizes?.lg || '1.125rem',
            maxWidth: '600px',
            margin: `0 auto ${theme.sizing?.spacing?.xl || '2rem'}`,
            lineHeight: theme.typography?.lineHeight || '1.6'
          }}>
            Browse our complete product catalog or use our search feature to find specific items.
          </p>
          <div style={{
            display: 'flex',
            gap: theme.sizing.spacing.lg || '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href={`${basePath}/shop`}>
              <Button variant="primary" size="large">
                Browse All Products
              </Button>
            </Link>
            <Link href={basePath || '/'}>
              <Button variant="outline" size="large">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}