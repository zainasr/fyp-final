// theme2-modern/sections/home/TestimonialsSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface TestimonialsSectionProps {
  theme: Theme2;
}

export default function TestimonialsSection({ theme }: TestimonialsSectionProps) {
  const config = theme.pages.home.testimonials;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{
          color: i < rating ? theme.visuals.colors.brand.accent : '#E5E5E5',
          fontSize: 'clamp(1rem, 1.5vw, 1.25rem)'
        }}
      >
        ★
      </span>
    ));
  };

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

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 45vw, 320px), 1fr))',
          gap: theme.layout.grid.gap
        }}>
          {config.items.map((testimonial, index) => (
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
                gap: 'clamp(1rem, 2vw, 1.5rem)'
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
              {/* Customer Info */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(0.75rem, 1.5vw, 1rem)'
              }}>
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  style={{
                    width: 'clamp(3rem, 8vw, 4rem)',
                    height: 'clamp(3rem, 8vw, 4rem)',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: `3px solid ${theme.visuals.colors.brand.secondary}`
                  }}
                />
                <div>
                  <h3 style={{
                    fontSize: theme.visuals.typography.sizes.body,
                    fontWeight: theme.visuals.typography.weights.semibold,
                    color: theme.visuals.colors.text.primary,
                    marginBottom: '0.25rem',
                    fontFamily: theme.visuals.typography.fonts.body
                  }}>
                    {testimonial.name}
                  </h3>
                  <p style={{
                    fontSize: theme.visuals.typography.sizes.small,
                    color: theme.visuals.colors.text.secondary,
                    fontFamily: theme.visuals.typography.fonts.body
                  }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div style={{
                display: 'flex',
                gap: '0.25rem'
              }}>
                {renderStars(testimonial.rating)}
              </div>

              {/* Review Text */}
              <p style={{
                fontSize: theme.visuals.typography.sizes.body,
                lineHeight: '1.7',
                color: theme.visuals.colors.text.secondary,
                fontFamily: theme.visuals.typography.fonts.body,
                flex: 1
              }}>
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}