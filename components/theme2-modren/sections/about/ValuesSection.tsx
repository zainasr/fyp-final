// theme2-modern/sections/about/ValuesSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface ValuesSectionProps {
  theme: Theme2;
}

export default function ValuesSection({ theme }: ValuesSectionProps) {
  const config = theme.pages.about.values;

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

        {/* Values Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 45vw, 280px), 1fr))',
          gap: theme.layout.grid.gap
        }}>
          {config.items.map((value, index) => (
            <div
              key={index}
              style={{
                background: theme.components.card.background,
                borderRadius: theme.components.card.borderRadius,
                padding: theme.components.card.padding,
                boxShadow: theme.components.card.shadow,
                transition: theme.visuals.effects.transitions.normal,
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(1rem, 2vw, 1.25rem)',
                borderLeft: `4px solid ${value.color}`,
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
                e.currentTarget.style.borderLeftWidth = '6px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.components.card.shadow;
                e.currentTarget.style.borderLeftWidth = '4px';
              }}
            >
              {/* Background Gradient */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '120px',
                height: '120px',
                background: `radial-gradient(circle, ${value.color}20 0%, transparent 70%)`,
                pointerEvents: 'none'
              }} />

              {/* Icon */}
              <div style={{
                fontSize: 'clamp(2.5rem, 5vw, 3rem)',
                lineHeight: '1',
                position: 'relative',
                zIndex: 1
              }}>
                {value.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: theme.visuals.typography.sizes.heading,
                fontWeight: theme.visuals.typography.weights.semibold,
                color: theme.visuals.colors.text.primary,
                fontFamily: theme.visuals.typography.fonts.heading,
                position: 'relative',
                zIndex: 1
              }}>
                {value.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: theme.visuals.typography.sizes.body,
                lineHeight: '1.7',
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
                position: 'relative',
                zIndex: 1
              }}>
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}