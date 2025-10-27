// theme2-modern/sections/categories/TwoColumnLayoutSection.tsx
import React, { useMemo } from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';
import ProductCard from '../shared/ProductCard';
import ProductCardSkeleton from '../shared/ProductCardSkeleton';

interface TwoColumnLayoutSectionProps {
  theme: Theme2;
  storeName: string;
  categories: any[];
  products: any[];
  selectedCategory: any | null;
  setSelectedCategory: (category: any) => void;
  dataLoading: boolean;
}

export default function TwoColumnLayoutSection({
  theme,
  storeName,
  categories,
  products,
  selectedCategory,
  setSelectedCategory,
  dataLoading
}: TwoColumnLayoutSectionProps) {
  const config = theme.pages.categories;
  const categoryImages = theme.pages.home.categoryShowcase.categoryImages;

  // Get products for selected category
  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return [];
    return products.filter(p => p.category_name === selectedCategory.name);
  }, [products, selectedCategory]);

  // Get product count per category
  const getCategoryProductCount = (categoryName: string) => {
    return products.filter(p => p.category_name === categoryName).length;
  };

  // Get category image
  const getCategoryImage = (categoryName: string) => {
    return categoryImages[categoryName] || categoryImages.default;
  };

  return (
    <section style={{
      padding: 'clamp(2rem, 4vw, 3rem) 0',
      background: theme.visuals.colors.background.main
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(250px, 300px) 1fr',
          gap: 'clamp(2rem, 4vw, 3rem)',
          alignItems: 'start'
        }}>
          {/* Left Sidebar - Category List */}
          <div style={{
            position: 'sticky',
            top: 'clamp(1rem, 2vw, 2rem)',
            background: theme.visuals.colors.background.alt,
            borderRadius: theme.visuals.effects.radius.medium,
            padding: 'clamp(1rem, 2vw, 1.5rem)',
            boxShadow: theme.visuals.effects.shadows.small
          }}>
            <h3 style={{
              fontSize: theme.visuals.typography.sizes.heading,
              fontWeight: theme.visuals.typography.weights.semibold,
              fontFamily: theme.visuals.typography.fonts.heading,
              color: theme.visuals.colors.text.primary,
              marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
              paddingBottom: '1rem',
              borderBottom: `2px solid ${theme.visuals.colors.brand.secondary}`
            }}>
              Categories
            </h3>

            {/* Loading State */}
            {dataLoading ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    style={{
                      height: '3rem',
                      background: theme.visuals.colors.background.main,
                      borderRadius: theme.visuals.effects.radius.small,
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }}
                  />
                ))}
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                {categories.map((category) => {
                  const isSelected = selectedCategory?.id === category.id;
                  const productCount = getCategoryProductCount(category.name);

                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category)}
                      style={{
                        padding: 'clamp(0.75rem, 1.5vw, 1rem)',
                        background: isSelected ? theme.visuals.colors.brand.secondary : theme.visuals.colors.background.main,
                        color: isSelected ? theme.visuals.colors.text.inverse : theme.visuals.colors.text.primary,
                        border: `2px solid ${isSelected ? theme.visuals.colors.brand.secondary : 'transparent'}`,
                        borderRadius: theme.visuals.effects.radius.small,
                        fontSize: theme.visuals.typography.sizes.body,
                        fontFamily: theme.visuals.typography.fonts.body,
                        fontWeight: isSelected ? theme.visuals.typography.weights.semibold : theme.visuals.typography.weights.normal,
                        cursor: 'pointer',
                        transition: theme.visuals.effects.transitions.fast,
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.background = `${theme.visuals.colors.brand.secondary}20`;
                          e.currentTarget.style.borderColor = theme.visuals.colors.brand.secondary;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.background = theme.visuals.colors.background.main;
                          e.currentTarget.style.borderColor = 'transparent';
                        }
                      }}
                    >
                      <span>{category.name}</span>
                      <span style={{
                        fontSize: theme.visuals.typography.sizes.small,
                        opacity: 0.8,
                        background: isSelected ? 'rgba(255,255,255,0.2)' : theme.visuals.colors.background.alt,
                        padding: '0.25rem 0.5rem',
                        borderRadius: theme.visuals.effects.radius.small
                      }}>
                        {productCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* View All Products Button */}
            {!dataLoading && (
              <Link href={`/${storeName}/preview/shop`}>
                <button style={{
                  marginTop: 'clamp(1rem, 2vw, 1.5rem)',
                  width: '100%',
                  padding: 'clamp(0.75rem, 1.5vw, 1rem)',
                  background: theme.visuals.colors.brand.primary,
                  color: theme.visuals.colors.text.inverse,
                  border: 'none',
                  borderRadius: theme.visuals.effects.radius.small,
                  fontSize: theme.visuals.typography.sizes.body,
                  fontFamily: theme.visuals.typography.fonts.body,
                  fontWeight: theme.visuals.typography.weights.medium,
                  cursor: 'pointer',
                  transition: theme.visuals.effects.transitions.normal
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.brand.secondary;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.brand.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  View All Products
                </button>
              </Link>
            )}
          </div>

          {/* Right Main Content */}
          <div>
            {dataLoading ? (
              <div>
                {/* Category Hero Skeleton */}
                <div style={{
                  height: 'clamp(200px, 35vw, 300px)',
                  background: theme.visuals.colors.background.alt,
                  borderRadius: theme.visuals.effects.radius.medium,
                  marginBottom: 'clamp(2rem, 4vw, 3rem)',
                  animation: 'pulse 1.5s ease-in-out infinite'
                }} />

                {/* Products Grid Skeleton */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))',
                  gap: theme.layout.grid.gap
                }}>
                  {Array.from({ length: 6 }).map((_, index) => (
                    <ProductCardSkeleton key={index} theme={theme} />
                  ))}
                </div>
              </div>
            ) : selectedCategory ? (
              <div>
                {/* Selected Category Hero Card */}
                <div style={{
                  position: 'relative',
                  height: config.card.height,
                  borderRadius: config.card.borderRadius,
                  overflow: 'hidden',
                  marginBottom: 'clamp(2rem, 4vw, 3rem)',
                  boxShadow: theme.visuals.effects.shadows.large
                }}>
                  {/* Background Image */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url(${getCategoryImage(selectedCategory.name)})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: theme.visuals.effects.transitions.slow
                  }} />

                  {/* Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: config.card.overlay
                  }} />

                  {/* Content */}
                  <div style={{
                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 'clamp(1.5rem, 3vw, 2rem)',
                    color: theme.visuals.colors.text.inverse
                  }}>
                    <h2 style={{
                      fontSize: theme.visuals.typography.sizes.title,
                      fontWeight: theme.visuals.typography.weights.bold,
                      fontFamily: theme.visuals.typography.fonts.heading,
                      marginBottom: '0.5rem',
                      lineHeight: '1.2'
                    }}>
                      {selectedCategory.name}
                    </h2>
                    {selectedCategory.description && (
                      <p style={{
                        fontSize: theme.visuals.typography.sizes.body,
                        opacity: 0.95,
                        marginBottom: '0.5rem',
                        fontFamily: theme.visuals.typography.fonts.body
                      }}>
                        {selectedCategory.description}
                      </p>
                    )}
                    <p style={{
                      fontSize: theme.visuals.typography.sizes.small,
                      opacity: 0.9,
                      fontFamily: theme.visuals.typography.fonts.body
                    }}>
                      {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'} available
                    </p>
                  </div>
                </div>

                {/* Products Grid */}
                {categoryProducts.length > 0 ? (
                  <div>
                    <h3 style={{
                      fontSize: theme.visuals.typography.sizes.heading,
                      fontWeight: theme.visuals.typography.weights.semibold,
                      fontFamily: theme.visuals.typography.fonts.heading,
                      color: theme.visuals.colors.text.primary,
                      marginBottom: 'clamp(1.5rem, 3vw, 2rem)'
                    }}>
                      Products in {selectedCategory.name}
                    </h3>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))',
                      gap: theme.layout.grid.gap
                    }}>
                      {categoryProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          theme={theme}
                          product={product}
                          storeName={storeName}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  // Empty State
                  <div style={{
                    textAlign: 'center',
                    padding: 'clamp(4rem, 8vw, 6rem) clamp(1rem, 2vw, 2rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 'clamp(1rem, 2vw, 1.5rem)',
                    background: theme.visuals.colors.background.alt,
                    borderRadius: theme.visuals.effects.radius.medium
                  }}>
                    <div style={{
                      fontSize: 'clamp(4rem, 8vw, 6rem)',
                      opacity: 0.3
                    }}>
                      📦
                    </div>
                    <h3 style={{
                      fontSize: theme.visuals.typography.sizes.subtitle,
                      fontWeight: theme.visuals.typography.weights.semibold,
                      color: theme.visuals.colors.text.primary,
                      fontFamily: theme.visuals.typography.fonts.heading
                    }}>
                      No Products Yet
                    </h3>
                    <p style={{
                      fontSize: theme.visuals.typography.sizes.body,
                      color: theme.visuals.colors.text.secondary,
                      fontFamily: theme.visuals.typography.fonts.body,
                      maxWidth: '500px'
                    }}>
                      This category doesn't have any products yet. Check back soon or explore other categories!
                    </p>
                  </div>
                )}
              </div>
            ) : (
              // No Category Selected
              <div style={{
                textAlign: 'center',
                padding: 'clamp(4rem, 8vw, 6rem) clamp(1rem, 2vw, 2rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'clamp(1rem, 2vw, 1.5rem)'
              }}>
                <div style={{
                  fontSize: 'clamp(4rem, 8vw, 6rem)',
                  opacity: 0.3
                }}>
                  📂
                </div>
                <h3 style={{
                  fontSize: theme.visuals.typography.sizes.subtitle,
                  fontWeight: theme.visuals.typography.weights.semibold,
                  color: theme.visuals.colors.text.primary,
                  fontFamily: theme.visuals.typography.fonts.heading
                }}>
                  Select a Category
                </h3>
                <p style={{
                  fontSize: theme.visuals.typography.sizes.body,
                  color: theme.visuals.colors.text.secondary,
                  fontFamily: theme.visuals.typography.fonts.body
                }}>
                  Choose a category from the sidebar to view products
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Responsive Note - Hide sidebar on mobile, show dropdown instead */}
        <style jsx>{`
          @media (max-width: 768px) {
            div[style*="gridTemplateColumns"] {
              grid-template-columns: 1fr !important;
            }
            div[style*="position: sticky"] {
              position: relative !important;
              top: auto !important;
            }
          }
        `}</style>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}