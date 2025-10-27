import React from 'react';
import { Theme2 } from '../../types/styles';

interface ProductCardSkeletonProps {
  theme: Theme2;
}

export default function ProductCardSkeleton({ theme }: ProductCardSkeletonProps) {
  return (
    <div style={{
      background: theme.components.card.background,
      borderRadius: theme.components.card.borderRadius,
      overflow: 'hidden',
      boxShadow: theme.components.card.shadow,
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Image Skeleton */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingTop: '125%',
        background: theme.visuals.colors.background.alt,
        animation: 'pulse 1.5s ease-in-out infinite'
      }} />

      {/* Content Skeleton */}
      <div style={{
        padding: theme.components.card.padding,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(0.5rem, 1vw, 0.75rem)'
      }}>
        {/* Category skeleton */}
        <div style={{
          height: '1rem',
          width: '40%',
          background: theme.visuals.colors.background.alt,
          borderRadius: theme.visuals.effects.radius.small,
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />

        {/* Title skeleton */}
        <div style={{
          height: '1.5rem',
          width: '80%',
          background: theme.visuals.colors.background.alt,
          borderRadius: theme.visuals.effects.radius.small,
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />

        {/* Description skeleton */}
        <div style={{
          height: '2.5rem',
          width: '100%',
          background: theme.visuals.colors.background.alt,
          borderRadius: theme.visuals.effects.radius.small,
          animation: 'pulse 1.5s ease-in-out infinite',
          marginTop: 'auto'
        }} />

        {/* Price skeleton */}
        <div style={{
          height: '2rem',
          width: '50%',
          background: theme.visuals.colors.background.alt,
          borderRadius: theme.visuals.effects.radius.small,
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}