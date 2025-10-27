import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface HeroSectionProps {
  theme: Theme2;
  storeName: string;
}

export default function HeroSection({ theme, storeName }: HeroSectionProps) {
  const hero = theme.pages.home.hero;
  const content = theme.content.home;

  return (
    <section style={{
      height: hero.height,
      background: `${hero.overlay}, url(${theme.images.home.hero.background}) center/cover no-repeat`,
      position: 'relative',
      color: theme.visuals.colors.text.inverse,
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding,
        width: '100%'
      }}>
        <div style={{
          maxWidth: 'clamp(300px, 90%, 700px)',
          textAlign: hero.textAlign
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            fontWeight: theme.visuals.typography.weights.bold,
            marginBottom: 'clamp(1rem, 2vw, 2rem)',
            fontFamily: theme.visuals.typography.fonts.heading,
            lineHeight: '1.2'
          }}>
            {content.heroTitle}
          </h1>
          <p style={{
            fontSize: theme.visuals.typography.sizes.subtitle,
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            opacity: 0.95,
            lineHeight: '1.6',
            fontFamily: theme.visuals.typography.fonts.body
          }}>
            {content.heroDescription}
          </p>
          <div style={{
            display: 'flex',
            gap: 'clamp(0.75rem, 1.5vw, 1rem)',
            flexWrap: 'wrap'
          }}>
            <Link href={`/${storeName}/preview/shop`}>
              <button style={{
                padding: theme.components.button.sizes.large.padding,
                fontSize: theme.components.button.sizes.large.fontSize,
                background: theme.components.button.variants.primary.background,
                color: theme.components.button.variants.primary.color,
                border: 'none',
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.semibold,
                cursor: 'pointer',
                transition: theme.visuals.effects.transitions.normal,
                fontFamily: theme.visuals.typography.fonts.body
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.primary.hover;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.primary.background;
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                {content.heroButtons.primary}
              </button>
            </Link>
            <Link href={`/${storeName}/preview/categories`}>
              <button style={{
                padding: theme.components.button.sizes.large.padding,
                fontSize: theme.components.button.sizes.large.fontSize,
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
                e.currentTarget.style.background = theme.visuals.colors.text.inverse;
                e.currentTarget.style.color = theme.visuals.colors.text.primary;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme.components.button.variants.outline.background;
                e.currentTarget.style.color = theme.components.button.variants.outline.color;
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                {content.heroButtons.secondary}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}