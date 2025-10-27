// theme2-modern/sections/about/AwardsSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface AwardsSectionProps {
  theme: Theme2;
}

export default function AwardsSection({ theme }: AwardsSectionProps) {
  const config = theme.pages.about.awards;

  const awards = [
    {
      title: 'Best E-Commerce Platform 2023',
      year: '2023',
      image: theme.images.about.awards.images[0]
    },
    {
      title: 'Excellence in Customer Service',
      year: '2022',
      image: theme.images.about.awards.images[1]
    },
    {
      title: 'Sustainable Business Award',
      year: '2021',
      image: theme.images.about.awards.images[2]
    }
  ];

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
            color: theme.visuals.colors.text.primary
          }}>
            {config.title}
          </h2>
        </div>

        {/* Awards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(clamp(200px, 35vw, 280px), 1fr))`,
          gap: config.grid.gap
        }}>
          {awards.map((award, index) => (
            <div
              key={index}
              style={{
                background: config.award.background,
                padding: config.award.padding,
                borderRadius: config.award.borderRadius,
                boxShadow: config.award.shadow,
                transition: theme.visuals.effects.transitions.normal,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'clamp(1rem, 2vw, 1.5rem)',
                textAlign: 'center',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
                e.currentTarget.style.background = theme.visuals.colors.background.main;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = config.award.shadow;
                e.currentTarget.style.background = config.award.background;
              }}
            >
              {/* Award Image */}
              <div style={{
                width: config.award.imageSize,
                height: config.award.imageSize,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `4px solid ${theme.visuals.colors.brand.accent}`,
                boxShadow: theme.visuals.effects.shadows.medium,
                transition: theme.visuals.effects.transitions.normal
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'rotate(5deg) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
              }}>
                <img
                  src={award.image}
                  alt={award.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>

              {/* Award Info */}
              <div>
                <h3 style={{
                  fontSize: theme.visuals.typography.sizes.heading,
                  fontWeight: theme.visuals.typography.weights.semibold,
                  color: theme.visuals.colors.text.primary,
                  fontFamily: theme.visuals.typography.fonts.heading,
                  marginBottom: '0.5rem',
                  lineHeight: '1.4'
                }}>
                  {award.title}
                </h3>
                <p style={{
                  fontSize: theme.visuals.typography.sizes.body,
                  color: theme.visuals.colors.brand.secondary,
                  fontWeight: theme.visuals.typography.weights.medium,
                  fontFamily: theme.visuals.typography.fonts.body
                }}>
                  {award.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}