// theme2-modern/sections/home/USPSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface USPSectionProps {
  theme: Theme2;
}

export default function USPSection({ theme }: USPSectionProps) {
  const config = theme.pages.home.uspSection;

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
          marginBottom: 'clamp(2rem, 4vw, 4rem)'
        }}>
          <h2 style={{
            fontSize: theme.visuals.typography.sizes.title,
            fontWeight: theme.visuals.typography.weights.bold,
            fontFamily: theme.visuals.typography.fonts.heading,
            color: theme.visuals.colors.text.primary,
            marginBottom: 'clamp(0.5rem, 1vw, 1rem)'
          }}>
            {config.title}
          </h2>
          <p style={{
            fontSize: theme.visuals.typography.sizes.body,
            color: theme.visuals.colors.text.secondary,
            fontFamily: theme.visuals.typography.fonts.body
          }}>
            {config.subtitle}
          </p>
        </div>

        {/* USP Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 45vw, 300px), 1fr))',
          gap: theme.layout.grid.gap
        }}>
          {config.items.map((item, index) => (
            <div
              key={index}
              style={{
                background: theme.components.card.background,
                borderRadius: theme.components.card.borderRadius,
                padding: theme.components.card.padding,
                boxShadow: theme.components.card.shadow,
                transition: theme.visuals.effects.transitions.normal,
                cursor: 'default',
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(0.75rem, 1.5vw, 1rem)',
                border: `2px solid transparent`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
                e.currentTarget.style.borderColor = theme.visuals.colors.brand.secondary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.components.card.shadow;
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              {/* Icon */}
              <div style={{
                fontSize: 'clamp(2.5rem, 5vw, 3rem)',
                lineHeight: '1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 'clamp(3.5rem, 8vw, 4.5rem)',
                height: 'clamp(3.5rem, 8vw, 4.5rem)',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.visuals.colors.brand.secondary}20 0%, ${theme.visuals.colors.brand.accent}20 100%)`
              }}>
                {item.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: theme.visuals.typography.sizes.heading,
                fontWeight: theme.visuals.typography.weights.semibold,
                color: theme.visuals.colors.text.primary,
                fontFamily: theme.visuals.typography.fonts.heading
              }}>
                {item.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: theme.visuals.typography.sizes.body,
                lineHeight: '1.7',
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}