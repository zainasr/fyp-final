// theme2-modern/sections/shop/ProductsGridSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';
import ProductCard from '../shared/ProductCard';
import ProductCardSkeleton from '../shared/ProductCardSkeleton';

interface ProductsGridSectionProps {
  theme: Theme2;
  storeName: string;
  products: any[];
  dataLoading: boolean;
  searchQuery: string;
  selectedCategory: string;
}

export default function ProductsGridSection({
  theme,
  storeName,
  products,
  dataLoading,
  searchQuery,
  selectedCategory
}: ProductsGridSectionProps) {
  const config = theme.pages.shop.products;
  const emptyState = theme.pages.shop.emptyState;

  return (
    <section style={{
      padding: config.padding,
      background: config.background
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        {/* Results Count */}
        {!dataLoading && (
          <div style={{
            marginBottom: 'clamp(1.5rem, 3vw, 2rem)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {products.length === 0 ? (
                'No products found'
              ) : (
                <>
                  Showing <strong style={{ color: theme.visuals.colors.text.primary }}>{products.length}</strong> {products.length === 1 ? 'product' : 'products'}
                  {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                  {searchQuery && ` matching "${searchQuery}"`}
                </>
              )}
            </p>
          </div>
        )}

        {/* Products Grid */}
        {dataLoading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))',
            gap: config.grid.gap
          }}>
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} theme={theme} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))',
            gap: config.grid.gap
          }}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                theme={theme}
                product={product}
                storeName={storeName}
              />
            ))}
          </div>
        ) : (
          // Empty State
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
              {emptyState.icon}
            </div>
            <h3 style={{
              fontSize: theme.visuals.typography.sizes.subtitle,
              fontWeight: theme.visuals.typography.weights.semibold,
              color: theme.visuals.colors.text.primary,
              fontFamily: theme.visuals.typography.fonts.heading
            }}>
              {emptyState.title}
            </h3>
            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body,
              maxWidth: '500px'
            }}>
              {emptyState.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}