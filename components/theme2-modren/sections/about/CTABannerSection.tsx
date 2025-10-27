// theme2-modern/sections/about/CTABannerSection.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface CTABannerSectionProps {
  theme: Theme2;
  storeName: string;
}

export default function CTABannerSection({ theme, storeName }: CTABannerSectionProps) {
  const config = theme.pages.about.ctaBanner;

  return (
    <section style={{
      padding: config.padding,
      background: config.background,
      position: 'relative'
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding,
        textAlign: 'center'
      }}>
        {/* Title */}
        <h2 style={{
          fontSize: theme.visuals.typography.sizes.title,
          fontWeight: theme.visuals.typography.weights.bold,
          fontFamily: theme.visuals.typography.fonts.heading,
          color: theme.visuals.colors.text.inverse,
          marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
          lineHeight: '1.2'
        }}>
          {config.title}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontSize: theme.visuals.typography.sizes.subtitle,
          color: theme.visuals.colors.text.inverse,
          opacity: 0.95,
          marginBottom: 'clamp(2rem, 4vw, 3rem)',
          fontFamily: theme.visuals.typography.fonts.body,
          maxWidth: '700px',
          margin: '0 auto',
        }}>
          {config.subtitle}
        </p>

        {/* CTA Button */}
        <Link href={`/${storeName}/preview/shop`}>
          <button style={{
            padding: theme.components.button.sizes.large.padding,
            fontSize: theme.components.button.sizes.large.fontSize,
            background: theme.visuals.colors.background.main,
            color: theme.visuals.colors.text.primary,
            border: 'none',
            borderRadius: theme.visuals.effects.radius.medium,
            fontWeight: theme.visuals.typography.weights.semibold,
            cursor: 'pointer',
            transition: theme.visuals.effects.transitions.normal,
            fontFamily: theme.visuals.typography.fonts.body,
            boxShadow: theme.visuals.effects.shadows.large
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
            e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
          }}>
            {config.buttonText}
          </button>
        </Link>
      </div>
    </section>
  );
}