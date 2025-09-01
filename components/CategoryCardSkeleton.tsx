'use client';

import React from 'react';
import { usePreviewTheme } from '../context/PreviewThemeProvider';

export default function CategoryCardSkeleton() {
  const { theme } = usePreviewTheme();

  return (
    <div
      style={{
        backgroundColor: theme.card.backgroundColor || 'white',
        borderRadius: theme.card.borderRadius || '16px',
        padding: theme.card.padding || '2rem',
        boxShadow: theme.card.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)',
        border: theme.card.border || '1px solid #f0f0f0',
        textAlign: 'center',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }}
    >
      {/* Category Image Skeleton */}
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        margin: `0 auto ${theme.sizing?.spacing?.lg || '1.5rem'}`,
        backgroundColor: '#e5e7eb',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Category Title Skeleton */}
      <div style={{
        height: '24px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: theme.sizing.spacing.xs || '0.5rem',
        width: '70%',
        margin: `0 auto ${theme.sizing.spacing.xs || '0.5rem'}`,
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Product Count Skeleton */}
      <div style={{
        height: '16px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: theme.sizing.spacing.lg || '1.5rem',
        width: '50%',
        margin: `0 auto ${theme.sizing.spacing.lg || '1.5rem'}`,
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Button Skeleton */}
      <div style={{
        height: '40px',
        backgroundColor: '#e5e7eb',
        borderRadius: theme.button?.borderRadius || '8px',
        width: '60%',
        margin: '0 auto',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}