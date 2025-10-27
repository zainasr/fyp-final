import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface BrandStorySectionProps {
  theme: Theme2;
  storeName: string;
}

export default function BrandStorySection({ theme, storeName }: BrandStorySectionProps) {
  const brandStory = theme.pages.home.brandStory;
  const content = theme.content.home;

  return (
    <section style={{
      padding: brandStory.padding,
      background: brandStory.background,
      textAlign: brandStory.textAlign as any
    }}>
      <div style={{
        maxWidth: brandStory.content.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        <h2 style={{
          fontSize: brandStory.title.fontSize,
          fontWeight: theme.visuals.typography.weights.bold,
          color: brandStory.title.color,
          marginBottom: brandStory.title.marginBottom,
          fontFamily: theme.visuals.typography.fonts.heading
        }}>
          {content.brandStoryTitle}
        </h2>
        <p style={{
          fontSize: brandStory.content.fontSize,
          lineHeight: brandStory.content.lineHeight,
          color: theme.visuals.colors.text.secondary,
          marginBottom: 'clamp(2rem, 4vw, 3rem)',
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          {content.brandStoryText}
        </p>
        <Link href={`/${storeName}/preview/about`}>
          <button style={{
            padding: theme.components.button.sizes.medium.padding,
            fontSize: theme.components.button.sizes.medium.fontSize,
            background: theme.components.button.variants.primary.background,
            color: theme.components.button.variants.primary.color,
            border: 'none',
            borderRadius: theme.visuals.effects.radius.medium,
            fontWeight: theme.visuals.typography.weights.semibold,
            cursor: 'pointer',
            transition: theme.visuals.effects.transitions.normal,
            fontFamily: theme.visuals.typography.fonts.body
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = theme.components.button.variants.primary.hover;
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = theme.components.button.variants.primary.background;
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            Learn More About Us →
          </button>
        </Link>
      </div>
    </section>
  );
}