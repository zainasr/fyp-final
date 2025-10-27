// theme2-modern/sections/about/TimelineSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface TimelineSectionProps {
  theme: Theme2;
}

export default function TimelineSection({ theme }: TimelineSectionProps) {
  const config = theme.pages.about.timeline;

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
          marginBottom: 'clamp(3rem, 6vw, 5rem)'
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

        {/* Timeline */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative'
        }}>
          {/* Timeline Line */}
          <div style={{
            position: 'absolute',
            left: 'clamp(1.5rem, 3vw, 2rem)',
            top: 0,
            bottom: 0,
            width: '3px',
            background: `linear-gradient(to bottom, ${theme.visuals.colors.brand.secondary}, ${theme.visuals.colors.brand.accent})`,
            display: 'none'
          }}
          className="timeline-line" />

          {/* Timeline Events */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(2rem, 4vw, 3rem)'
          }}>
            {config.events.map((event, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: 'clamp(1rem, 2vw, 2rem)',
                  alignItems: 'flex-start',
                  position: 'relative'
                }}
              >
                {/* Year Badge */}
                <div style={{
                  minWidth: 'clamp(3.5rem, 8vw, 4.5rem)',
                  height: 'clamp(3.5rem, 8vw, 4.5rem)',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.visuals.colors.brand.secondary}, ${theme.visuals.colors.brand.accent})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                  flexShrink: 0,
                  boxShadow: theme.visuals.effects.shadows.medium,
                  transition: theme.visuals.effects.transitions.normal
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                }}>
                  {event.icon}
                </div>

                {/* Event Content */}
                <div style={{
                  flex: 1,
                  background: theme.visuals.colors.background.alt,
                  padding: 'clamp(1.5rem, 3vw, 2rem)',
                  borderRadius: theme.visuals.effects.radius.medium,
                  boxShadow: theme.visuals.effects.shadows.small,
                  transition: theme.visuals.effects.transitions.normal
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(8px)';
                  e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.small;
                }}>
                  <div style={{
                    fontSize: theme.visuals.typography.sizes.heading,
                    fontWeight: theme.visuals.typography.weights.bold,
                    color: theme.visuals.colors.brand.secondary,
                    marginBottom: '0.5rem',
                    fontFamily: theme.visuals.typography.fonts.heading
                  }}>
                    {event.year}
                  </div>
                  <h3 style={{
                    fontSize: theme.visuals.typography.sizes.heading,
                    fontWeight: theme.visuals.typography.weights.semibold,
                    color: theme.visuals.colors.text.primary,
                    marginBottom: '0.75rem',
                    fontFamily: theme.visuals.typography.fonts.heading
                  }}>
                    {event.title}
                  </h3>
                  <p style={{
                    fontSize: theme.visuals.typography.sizes.body,
                    lineHeight: '1.7',
                    color: theme.visuals.colors.text.secondary,
                    fontFamily: theme.visuals.typography.fonts.body
                  }}>
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          .timeline-line {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
}