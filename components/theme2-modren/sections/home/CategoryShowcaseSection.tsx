// theme2-modern/sections/home/CategoryShowcaseSection.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface CategoryShowcaseSectionProps {
  theme: Theme2;
  storeName: string;
  categories: any[];
  dataLoading: boolean;
}

export default function CategoryShowcaseSection({ 
  theme, 
  storeName, 
  categories, 
  dataLoading 
}: CategoryShowcaseSectionProps) {
  const showcase = theme.pages.home.categoryShowcase;

  const getCategoryImage = (categoryName: string) => {
    return showcase.categoryImages[categoryName] || showcase.categoryImages.default;
  };

  return (
    <section style={{
      padding: showcase.padding,
      background: showcase.background
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        {/* Title */}
        <h2 style={{
          fontSize: theme.visuals.typography.sizes.heading,
          fontWeight: theme.visuals.typography.weights.bold,
          color: theme.visuals.colors.text.primary,
          textAlign: 'center',
          marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
          fontFamily: theme.visuals.typography.fonts.heading
        }}>
          {showcase.title}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontSize: theme.visuals.typography.sizes.body,
          color: theme.visuals.colors.text.secondary,
          textAlign: 'center',
          marginBottom: 'clamp(2rem, 4vw, 3rem)',
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          {showcase.subtitle}
        </p>

        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, minmax(clamp(250px, 45vw, 350px), 1fr))`,
          gap: showcase.grid.gap
        }}>
          {dataLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} style={{
                height: showcase.card.height,
                background: theme.visuals.colors.background.alt,
                borderRadius: theme.visuals.effects.radius.large,
                animation: 'pulse 1.5s ease-in-out infinite'
              }} />
            ))
          ) : categories.length > 0 ? (
            categories.slice(0, 6).map((category) => (
              <Link 
                key={category.id} 
                href={`/${storeName}/preview/shop?category=${encodeURIComponent(category.name)}`}
              >
                <div style={{
                  position: 'relative',
                  height: showcase.card.height,
                  borderRadius: theme.visuals.effects.radius.large,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: theme.visuals.effects.transitions.normal
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  const overlay = e.currentTarget.querySelector('.category-overlay') as HTMLElement;
                  if (overlay) overlay.style.background = showcase.card.hoverOverlay;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  const overlay = e.currentTarget.querySelector('.category-overlay') as HTMLElement;
                  if (overlay) overlay.style.background = showcase.card.overlay;
                }}>
                  {/* Image */}
                  <img 
                    src={getCategoryImage(category.name)} 
                    alt={category.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />

                  {/* Overlay */}
                  <div 
                    className="category-overlay"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: showcase.card.overlay,
                      transition: theme.visuals.effects.transitions.normal
                    }}
                  />

                  {/* Content */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    padding: 'clamp(1.5rem, 3vw, 2rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    color: theme.visuals.colors.text.inverse
                  }}>
                    <h3 style={{
                      fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                      fontWeight: theme.visuals.typography.weights.bold,
                      marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
                      fontFamily: theme.visuals.typography.fonts.heading
                    }}>
                      {category.name}
                    </h3>
                    <p style={{
                      fontSize: theme.visuals.typography.sizes.small,
                      opacity: 0.95,
                      fontFamily: theme.visuals.typography.fonts.body
                    }}>
                      {category.description || 'Explore collection'}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: 'clamp(2rem, 4vw, 3rem)',
              background: theme.visuals.colors.background.alt,
              borderRadius: theme.visuals.effects.radius.large
            }}>
              <div style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '1rem' }}>📂</div>
              <p style={{
                color: theme.visuals.colors.text.secondary,
                fontSize: theme.visuals.typography.sizes.body,
                fontFamily: theme.visuals.typography.fonts.body
              }}>
                No categories available
              </p>
            </div>
          )}
        </div>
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