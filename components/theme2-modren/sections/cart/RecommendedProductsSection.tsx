// theme2-modern/sections/cart/RecommendedProductsSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';
import ProductCard from '../shared/ProductCard';
import ProductCardSkeleton from '../shared/ProductCardSkeleton';

interface RecommendedProductsSectionProps {
  theme: Theme2;
  storeName: string;
  products: any[];
  dataLoading: boolean;
}

export default function RecommendedProductsSection({
  theme,
  storeName,
  products,
  dataLoading
}: RecommendedProductsSectionProps) {
  const config = theme.pages.cart.recommendedProducts;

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
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(2rem, 4vw, 3rem)'
        }}>
          <h2 style={{
            fontSize: theme.visuals.typography.sizes.title,
            fontWeight: theme.visuals.typography.weights.bold,
            fontFamily: theme.visuals.typography.fonts.heading,
            color: theme.visuals.colors.text.primary
          }}>
            {config.title}
          </h2>
        </div>

        {/* Products Grid */}
        {dataLoading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))`,
            gap: config.grid.gap
          }}>
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} theme={theme} />
            ))}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))`,
            gap: config.grid.gap
          }}>
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                theme={theme}
                product={product}
                storeName={storeName}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}