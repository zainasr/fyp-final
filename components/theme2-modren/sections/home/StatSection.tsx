// theme2-modern/sections/home/StatsSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface StatsSectionProps {
  theme: Theme2;
}

export default function StatsSection({ theme }: StatsSectionProps) {
  const config = theme.pages.home.stats;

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
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(180px, 40vw, 240px), 1fr))',
          gap: theme.layout.grid.gap,
          textAlign: 'center'
        }}>
          {config.items.map((stat, index) => (
            <div
              key={index}
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: theme.visuals.effects.radius.medium,
                background: 'rgba(255, 255, 255, 0.05)',
                transition: theme.visuals.effects.transitions.normal,
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Icon */}
              <div style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                marginBottom: 'clamp(0.75rem, 1.5vw, 1rem)',
                filter: 'grayscale(0.3)'
              }}>
                {stat.icon}
              </div>

              {/* Value */}
              <div style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: theme.visuals.typography.weights.bold,
                fontFamily: theme.visuals.typography.fonts.heading,
                color: theme.visuals.colors.text.inverse,
                marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
                lineHeight: '1.2'
              }}>
                {stat.value}
              </div>

              {/* Label */}
              <div style={{
                fontSize: theme.visuals.typography.sizes.body,
                color: theme.visuals.colors.text.inverse,
                opacity: 0.8,
                fontFamily: theme.visuals.typography.fonts.body
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}