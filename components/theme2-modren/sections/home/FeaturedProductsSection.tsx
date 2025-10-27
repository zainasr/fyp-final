// theme2-modern/sections/home/FeaturedProductsSection.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';
import ProductCard from '../shared/ProductCard';
import ProductCardSkeleton from '../shared/ProductCardSkeleton';


interface FeaturedProductsSectionProps {
  theme: Theme2;
  storeName: string;
  featuredProducts: any[];
  dataLoading: boolean;
}

export default function FeaturedProductsSection({ 
  theme, 
  storeName, 
  featuredProducts, 
  dataLoading 
}: FeaturedProductsSectionProps) {
  const featured = theme.pages.home.featuredProducts;

  return (
    <section style={{
      padding: featured.padding,
      background: featured.background
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-block',
          padding: 'clamp(0.5rem, 1vw, 0.75rem) clamp(1rem, 2vw, 1.5rem)',
          background: featured.badge.background,
          color: featured.badge.color,
          borderRadius: theme.visuals.effects.radius.large,
          fontSize: theme.visuals.typography.sizes.small,
          fontWeight: theme.visuals.typography.weights.semibold,
          marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          {featured.badge.text}
        </div>

        {/* Title */}
        <h2 style={{
          fontSize: theme.visuals.typography.sizes.heading,
          fontWeight: theme.visuals.typography.weights.bold,
          color: theme.visuals.colors.text.primary,
          marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
          fontFamily: theme.visuals.typography.fonts.heading
        }}>
          {featured.title}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontSize: theme.visuals.typography.sizes.body,
          color: theme.visuals.colors.text.secondary,
          marginBottom: 'clamp(2rem, 4vw, 3rem)',
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          {featured.subtitle}
        </p>

        {/* Products Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, minmax(clamp(200px, 40vw, 280px), 1fr))`,
          gap: featured.grid.gap
        }}>
          {dataLoading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} theme={theme} />
            ))
          ) : featuredProducts.length > 0 ? (
            featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} theme={theme} storeName={storeName} />
            ))
          ) : (
            <div style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: 'clamp(2rem, 4vw, 3rem)',
              background: theme.visuals.colors.background.alt,
              borderRadius: theme.visuals.effects.radius.large
            }}>
              <div style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '1rem' }}>📦</div>
              <p style={{
                color: theme.visuals.colors.text.secondary,
                fontSize: theme.visuals.typography.sizes.body,
                fontFamily: theme.visuals.typography.fonts.body
              }}>
                No featured products available
              </p>
            </div>
          )}
        </div>

        {/* View All Button */}
        {featuredProducts.length > 0 && (
          <div style={{
            textAlign: 'center',
            marginTop: 'clamp(2rem, 4vw, 3rem)'
          }}>
            <Link href={`/${storeName}/preview/shop`}>
              <button style={{
                padding: theme.components.button.sizes.medium.padding,
                fontSize: theme.components.button.sizes.medium.fontSize,
                background: theme.components.button.variants.outline.background,
                color: theme.components.button.variants.outline.color,
                border: theme.components.button.variants.outline.border,
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.semibold,
                cursor: 'pointer',
                transition: theme.visuals.effects.transitions.normal,
                fontFamily: theme.visuals.typography.fonts.body
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.outline.hover;
                e.currentTarget.style.color = theme.visuals.colors.text.inverse;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.outline.background;
                e.currentTarget.style.color = theme.components.button.variants.outline.color;
              }}>
                View All Products →
              </button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}