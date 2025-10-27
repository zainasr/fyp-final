// theme2-modern/sections/shop/FeaturedBannerSection.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface FeaturedBannerSectionProps {
  theme: Theme2;
  storeName: string;
}

export default function FeaturedBannerSection({ theme, storeName }: FeaturedBannerSectionProps) {
  const config = theme.pages.shop.featuredBanner;
  const content = theme.content.shop;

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
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(300px, 45vw, 500px), 1fr))',
          gap: 'clamp(2rem, 4vw, 3rem)',
          alignItems: 'center',
          background: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          overflow: 'hidden',
          boxShadow: theme.visuals.effects.shadows.large
        }}>
          {/* Image */}
          <div style={{
            position: 'relative',
            width: '100%',
            paddingTop: '75%',
            overflow: 'hidden'
          }}>
            <img
              src={config.image}
              alt={config.title}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: theme.visuals.effects.transitions.slow
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            />
          </div>

          {/* Content */}
          <div style={{
            padding: 'clamp(2rem, 4vw, 3rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(1rem, 2vw, 1.5rem)'
          }}>
            <h2 style={{
              fontSize: theme.visuals.typography.sizes.title,
              fontWeight: theme.visuals.typography.weights.bold,
              fontFamily: theme.visuals.typography.fonts.heading,
              color: theme.visuals.colors.text.primary,
              lineHeight: '1.2'
            }}>
              {config.title}
            </h2>
            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              lineHeight: '1.7',
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {config.description}
            </p>
            <Link href={`/${storeName}/preview/categories`}>
              <button style={{
                padding: theme.components.button.sizes.medium.padding,
                fontSize: theme.components.button.sizes.medium.fontSize,
                background: theme.components.button.variants.primary.background,
                color: theme.components.button.variants.primary.color,
                border: 'none',
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.semibold,
                cursor: 'pointer',
                transition: theme.visuals.effects.transitions.normal,
                fontFamily: theme.visuals.typography.fonts.body,
                alignSelf: 'flex-start'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.primary.hover;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.primary.background;
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                Explore Collection
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}