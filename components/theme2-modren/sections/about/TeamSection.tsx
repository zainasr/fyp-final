// theme2-modern/sections/about/TeamSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface TeamSectionProps {
  theme: Theme2;
}

export default function TeamSection({ theme }: TeamSectionProps) {
  const config = theme.pages.about.team;
  const content = theme.content.about;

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

        {/* Team Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(clamp(250px, 40vw, 300px), 1fr))`,
          gap: config.grid.gap
        }}>
          {content.teamMembers.map((member, index) => (
            <div
              key={index}
              style={{
                background: theme.components.card.background,
                borderRadius: theme.components.card.borderRadius,
                overflow: 'hidden',
                boxShadow: theme.components.card.shadow,
                transition: theme.visuals.effects.transitions.normal,
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.components.card.shadow;
              }}
            >
              {/* Member Image */}
              <div style={{
                position: 'relative',
                width: '100%',
                paddingTop: '100%',
                background: theme.visuals.colors.background.alt,
                overflow: 'hidden'
              }}>
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: theme.visuals.effects.transitions.normal
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>

              {/* Member Info */}
              <div style={{
                padding: theme.components.card.padding,
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(0.5rem, 1vw, 0.75rem)'
              }}>
                <h3 style={{
                  fontSize: theme.visuals.typography.sizes.heading,
                  fontWeight: theme.visuals.typography.weights.semibold,
                  color: theme.visuals.colors.text.primary,
                  fontFamily: theme.visuals.typography.fonts.heading
                }}>
                  {member.name}
                </h3>
                <p style={{
                  fontSize: theme.visuals.typography.sizes.body,
                  color: theme.visuals.colors.brand.secondary,
                  fontWeight: theme.visuals.typography.weights.medium,
                  fontFamily: theme.visuals.typography.fonts.body
                }}>
                  {member.role}
                </p>
                <p style={{fontSize: theme.visuals.typography.sizes.body,
                  lineHeight: '1.6',
                  color: theme.visuals.colors.text.secondary,
                  fontFamily: theme.visuals.typography.fonts.body
                }}>
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}