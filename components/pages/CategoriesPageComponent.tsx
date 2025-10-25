'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import Button from '../Button';
import CategoryCardSkeleton from '../CategoryCardSkeleton';
import ProductCard from '../ProductCard';
import ProductCardSkeleton from '../ProductCardSkeleton';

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

  // Helper functions to get styles from different theme structures
  const getPageSection = () => {
    return (theme as any)?.pageSection || { padding: '2rem', backgroundColor: '#f8f9fa', background: undefined };
  };

  const getContainer = () => {
    if ('layout' in theme) {
      return theme.layout.container;
    }
    return (theme as any)?.container || { maxWidth: '1200px', margin: '0 auto' };
  };

  const getSizing = () => {
    if ('sizing' in theme) {
      return theme.sizing;
    }
    return (theme as any)?.sizing || {};
  };

  const getTypography = () => {
    if ('visuals' in theme && 'typography' in theme.visuals) {
      return theme.visuals.typography;
    }
    return (theme as any)?.typography || {};
  };

  const getCardStyles = () => {
    if ('components' in theme) {
      return theme.components.card;
    }
    return (theme as any)?.card || {};
  };

  const getCategoryCard = () => {
    return (theme as any)?.categoryCard || { titleColor: '#333', descriptionColor: '#666' };
  };

  const getButton = () => {
    if ('components' in theme) {
      return theme.components.button;
    }
    return (theme as any)?.button || {};
  };

  const pageSection = getPageSection();
  const container = getContainer();
  const sizing = getSizing();
  const typography = getTypography();
  const cardStyles = getCardStyles();
  const categoryCard = getCategoryCard();
  const buttonStyles = getButton();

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
      padding: pageSection.padding || '2rem',
      backgroundColor: pageSection.backgroundColor || '#f8f9f9',
      background: pageSection.background,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: container.maxWidth || '1200px',
        margin: container.margin || '0 auto',
        padding: container.padding || '0 1rem'
      }}>
        {/* Page Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: sizing?.spacing?.['3xl'] || '4rem'
        }}>
          <h1 style={{
            fontSize: sizing?.textSizes?.['3xl'] || sizing?.sizes?.title || '3rem',
            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
            marginBottom: sizing?.spacing?.lg || '1rem',
            color: typography?.color || '#333'
          }}>
            Shop by Categories
          </h1>
          <p style={{
            fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1.125rem',
            color: categoryCard?.descriptionColor || '#666',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: typography?.lineHeight || '1.6'
          }}>
            Browse our carefully curated product categories to find exactly what you're looking for.
          </p>
        </div>

        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: sizing?.spacing?.xl || '2rem',
          marginBottom: sizing?.spacing?.['3xl'] || '4rem'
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
                  backgroundColor: cardStyles?.background || cardStyles?.backgroundColor || 'white',
                  borderRadius: cardStyles?.borderRadius || '16px',
                  padding: cardStyles?.padding || '2rem',
                  boxShadow: cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)',
                  border: cardStyles?.border || '1px solid #f0f0f0',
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
                  e.currentTarget.style.boxShadow = cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)';
                }}
              >
                {/* Category Image */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: `0 auto ${sizing?.spacing?.lg || '1.5rem'}`,
                  border: `3px solid ${categoryColor}`,
                  backgroundColor: pageSection?.backgroundColor || '#f8f9fa',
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
                  fontSize: sizing?.textSizes?.xl || sizing?.sizes?.heading || '1.25rem',
                  fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
                  marginBottom: sizing?.spacing?.xs || '0.5rem',
                  color: categoryCard?.titleColor || '#333'
                }}>
                  {category.name}
                </h3>

                <p style={{
                  color: categoryCard?.descriptionColor || '#666',
                  marginBottom: sizing?.spacing?.lg || '1.5rem',
                  fontSize: sizing?.textSizes?.sm || sizing?.sizes?.small || '0.875rem'
                }}>
                  {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} available
                </p>

                {/* Browse Button */}
                <Link href={`${basePath}/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button
                    variant="primary"
                    size="medium"
                    styles={{
                      ...(theme as any).button,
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
              marginBottom: sizing?.spacing?.['3xl'] || '4rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: sizing?.spacing?.xl || '2rem',
                flexWrap: 'wrap',
                gap: sizing?.spacing?.md || '0.75rem'
              }}>
                <div>
                  <h2 style={{
                    fontSize: sizing?.textSizes?.['2xl'] || sizing?.sizes?.subtitle || '1.5rem',
                    fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
                    color: typography?.color || '#333',
                    marginBottom: sizing?.spacing?.xs || '0.5rem'
                  }}>
                    Featured in {category.name}
                  </h2>
                  <p style={{
                    color: categoryCard?.descriptionColor || '#666',
                    fontSize: sizing?.textSizes?.base || sizing?.sizes?.body || '1rem',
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
                gap: sizing?.spacing?.xl || '2rem'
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
          backgroundColor: cardStyles?.background || cardStyles?.backgroundColor || 'white',
          borderRadius: cardStyles?.borderRadius || '16px',
          padding: cardStyles?.padding || '3rem 2rem',
          textAlign: 'center',
          boxShadow: cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: cardStyles?.border || '1px solid #f0f0f0'
        }}>
          <h2 style={{
            fontSize: sizing?.textSizes?.['2xl'] || sizing?.sizes?.subtitle || '2rem',
            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
            marginBottom: sizing?.spacing?.lg || '1rem',
            color: typography?.color || '#333'
          }}>
            Can't Find What You're Looking For?
          </h2>
          <p style={{
            color: categoryCard?.descriptionColor || '#666',
            marginBottom: sizing?.spacing?.xl || '2rem',
            fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1.125rem',
            maxWidth: '600px',
            margin: `0 auto ${sizing?.spacing?.xl || '2rem'}`,
            lineHeight: typography?.lineHeight || '1.6'
          }}>
            Browse our complete product catalog or use our search feature to find specific items.
          </p>
          <div style={{
            display: 'flex',
            gap: sizing?.spacing?.lg || '1rem',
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