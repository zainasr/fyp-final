// theme2-modern/sections/about/MissionVisionSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface MissionVisionSectionProps {
  theme: Theme2;
}

export default function MissionVisionSection({ theme }: MissionVisionSectionProps) {
  const config = theme.pages.about.missionVision;
  const content = theme.content.about;

  const cards = [
    {
      icon: '🎯',
      title: content.missionTitle,
      text: content.missionText,
      gradient: `linear-gradient(135deg, ${theme.visuals.colors.brand.secondary}, ${theme.visuals.colors.brand.accent})`
    },
    {
      icon: '🔭',
      title: content.visionTitle,
      text: content.visionText,
      gradient: `linear-gradient(135deg, ${theme.visuals.colors.brand.primary}, ${theme.visuals.colors.brand.secondary})`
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
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(300px, 45vw, 450px), 1fr))',
          gap: config.gap
        }}>
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                background: config.card.background,
                padding: config.card.padding,
                borderRadius: config.card.borderRadius,
                boxShadow: config.card.shadow,
                transition: theme.visuals.effects.transitions.normal,
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(1rem, 2vw, 1.5rem)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.large;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = config.card.shadow;
              }}
            >
              {/* Gradient Overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '5px',
                background: card.gradient
              }} />

              {/* Icon */}
              <div style={{
                fontSize: 'clamp(3rem, 6vw, 4rem)',
                lineHeight: '1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 'clamp(4.5rem, 10vw, 6rem)',
                height: 'clamp(4.5rem, 10vw, 6rem)',
                borderRadius: '50%',
                background: card.gradient,
                margin: '0 auto'
              }}>
                {card.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: theme.visuals.typography.sizes.subtitle,
                fontWeight: theme.visuals.typography.weights.bold,
                color: theme.visuals.colors.text.primary,
                fontFamily: theme.visuals.typography.fonts.heading,
                textAlign: 'center'
              }}>
                {card.title}
              </h3>

              {/* Text */}
              <p style={{
                fontSize: theme.visuals.typography.sizes.body,
                lineHeight: '1.8',
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
                textAlign: 'center'
              }}>
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}