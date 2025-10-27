// theme2-modern/sections/shop/HeroSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface HeroSectionProps {
  theme: Theme2;
  storeName: string;
}

export default function HeroSection({ theme, storeName }: HeroSectionProps) {
  const config = theme.pages.shop.hero;
  const content = theme.content.shop;

  return (
    <section style={{
      height: config.height,
      background: `${config.overlay}, url(${theme.images.shop.hero.background}) center/cover no-repeat`,
      position: 'relative',
      color: theme.visuals.colors.text.inverse,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding,
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: theme.visuals.typography.sizes.title,
          fontWeight: theme.visuals.typography.weights.bold,
          marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
          fontFamily: theme.visuals.typography.fonts.heading,
          lineHeight: '1.2'
        }}>
          {content.heroTitle}
        </h1>
        <p style={{
          fontSize: theme.visuals.typography.sizes.subtitle,
          opacity: 0.95,
          fontFamily: theme.visuals.typography.fonts.body,
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          {content.heroSubtitle}
        </p>
      </div>
    </section>
  );
}