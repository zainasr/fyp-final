// theme2-modern/sections/cart/EmptyStateSection.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface EmptyStateSectionProps {
  theme: Theme2;
  storeName: string;
}

export default function EmptyStateSection({ theme, storeName }: EmptyStateSectionProps) {
  const config = theme.pages.cart.emptyState;

  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 8rem) 0',
      background: theme.visuals.colors.background.main
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'clamp(1.5rem, 3vw, 2rem)'
      }}>
        {/* Icon */}
        <div style={{
          fontSize: config.iconSize,
          opacity: 0.3
        }}>
          {config.icon}
        </div>

        {/* Title */}
        <h2 style={{
          fontSize: theme.visuals.typography.sizes.title,
          fontWeight: theme.visuals.typography.weights.bold,
          fontFamily: theme.visuals.typography.fonts.heading,
          color: theme.visuals.colors.text.primary
        }}>
          {config.title}
        </h2>

        {/* Description */}
        <p style={{
          fontSize: theme.visuals.typography.sizes.body,
          color: theme.visuals.colors.text.secondary,
          fontFamily: theme.visuals.typography.fonts.body,
          maxWidth: '500px'
        }}>
          {config.description}
        </p>

        {/* CTA Button */}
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
            fontFamily: theme.visuals.typography.fonts.body,
            marginTop: '1rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = theme.components.button.variants.primary.hover;
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = theme.components.button.variants.primary.background;
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            Continue Shopping
          </button>
        </Link>
      </div>
    </section>
  );
}