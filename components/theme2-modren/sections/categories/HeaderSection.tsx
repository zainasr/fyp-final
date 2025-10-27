// theme2-modern/sections/categories/HeaderSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface HeaderSectionProps {
  theme: Theme2;
}


export default function HeaderSection({ theme }: HeaderSectionProps) {
  const config = theme.pages.categories.header;
  const content = theme.content.categories;

  return (
    <section style={{
      padding: config.padding,
      background: config.background,
      borderBottom: `1px solid ${theme.visuals.colors.background.alt}`
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding,
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: config.title.fontSize,
          fontWeight: theme.visuals.typography.weights.bold,
          fontFamily: theme.visuals.typography.fonts.heading,
          color: config.title.color,
          marginBottom: config.title.marginBottom
        }}>
          {content.pageTitle}
        </h1>
        <p style={{
          fontSize: config.subtitle.fontSize,
          color: config.subtitle.color,
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          {content.pageDescription}
        </p>
      </div>
    </section>
  );
}