// theme2-modern/sections/cart/HeaderSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface HeaderSectionProps {
  theme: Theme2;
}

export default function HeaderSection({ theme }: HeaderSectionProps) {
  const config = theme.pages.cart.header;

  return (
    <section style={{
      padding: config.padding,
      background: config.background,
      borderBottom: `1px solid ${theme.visuals.colors.background.alt}`
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        <h1 style={{
          fontSize: theme.visuals.typography.sizes.title,
          fontWeight: theme.visuals.typography.weights.bold,
          fontFamily: theme.visuals.typography.fonts.heading,
          color: theme.visuals.colors.text.primary
        }}>
          Your Cart
        </h1>
      </div>
    </section>
  );
}