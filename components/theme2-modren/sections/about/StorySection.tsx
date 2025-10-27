// theme2-modern/sections/about/StorySection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface StorySectionProps {
  theme: Theme2;
}

export default function StorySection({ theme }: StorySectionProps) {
  const config = theme.pages.about.story;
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
        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(300px, 45vw, 500px), 1fr))',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center'
        }}>
          {/* Text Content */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(1rem, 2vw, 1.5rem)'
          }}>
            <h2 style={{
              fontSize: theme.visuals.typography.sizes.title,
              fontWeight: theme.visuals.typography.weights.bold,
              fontFamily: theme.visuals.typography.fonts.heading,
              color: theme.visuals.colors.text.primary,
              marginBottom: 'clamp(0.5rem, 1vw, 1rem)'
            }}>
              {content.storyTitle}
            </h2>

            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              lineHeight: '1.8',
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {content.storyParagraph1}
            </p>

            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              lineHeight: '1.8',
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {content.storyParagraph2}
            </p>

            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              lineHeight: '1.8',
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {content.storyParagraph3}
            </p>
          </div>

          {/* Image */}
          <div style={{
            position: 'relative',
            width: '100%',
            paddingTop: '125%',
            borderRadius: config.image.borderRadius,
            overflow: 'hidden',
            boxShadow: theme.visuals.effects.shadows.large
          }}>
            <img
              src={config.image.url}
              alt="Our Story"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>

        {/* Stats Grid Below */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(150px, 35vw, 200px), 1fr))',
          gap: theme.layout.grid.gap,
          marginTop: 'clamp(3rem, 6vw, 5rem)',
          textAlign: 'center'
        }}>
          {theme.pages.home.stats.items.map((stat, index) => (
            <div
              key={index}
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                background: theme.visuals.colors.background.alt,
                borderRadius: theme.visuals.effects.radius.medium,
                transition: theme.visuals.effects.transitions.normal
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)'
              }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: theme.visuals.typography.weights.bold,
                fontFamily: theme.visuals.typography.fonts.heading,
                color: theme.visuals.colors.text.primary,
                marginBottom: '0.5rem'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: theme.visuals.typography.sizes.small,
                color: theme.visuals.colors.text.secondary,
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