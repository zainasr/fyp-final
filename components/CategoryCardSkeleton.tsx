'use client';

import React from 'react';
import { usePreviewTheme } from '../context/PreviewThemeProvider';

export default function CategoryCardSkeleton() {
  const { theme } = usePreviewTheme();
  
  // Helper to safely access theme properties for both Theme1 and Theme2
  const getCardBackground = () => {
    return (theme as any)?.components?.card?.background || (theme as any)?.card?.backgroundColor || 'white';
  };
  
  const getCardRadius = () => {
    return (theme as any)?.visuals?.effects?.radius?.large || (theme as any)?.card?.borderRadius || '16px';
  };
  
  const getCardPadding = () => {
    return (theme as any)?.components?.card?.padding || (theme as any)?.card?.padding || '2rem';
  };
  
  const getCardShadow = () => {
    return (theme as any)?.visuals?.effects?.shadows?.medium || (theme as any)?.card?.boxShadow || '0 4px 20px rgba(0, 0, 0, 0.08)';
  };
  
  const getCardBorder = () => {
    return (theme as any)?.card?.border || '1px solid #f0f0f0';
  };

  return (
    <div
      style={{
        backgroundColor: getCardBackground(),
        borderRadius: getCardRadius(),
        padding: getCardPadding(),
        boxShadow: getCardShadow(),
        border: getCardBorder(),
        textAlign: 'center',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }}
    >
      {/* Category Image Skeleton */}
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        margin: `0 auto ${(theme as any).sizing?.spacing?.lg || '1.5rem'}`,
        backgroundColor: '#e5e7eb',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Category Title Skeleton */}
      <div style={{
        height: '24px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: (theme as any).sizing?.spacing?.xs || '0.5rem',
        width: '70%',
        margin: `0 auto ${(theme as any).sizing?.spacing?.xs || '0.5rem'}`,
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Product Count Skeleton */}
      <div style={{
        height: '16px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: (theme as any).sizing?.spacing?.lg || '1.5rem',
        width: '50%',
        margin: `0 auto ${(theme as any).sizing?.spacing?.lg || '1.5rem'}`,
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }} />
      
      {/* Button Skeleton */}
      <div style={{
        height: '40px',
        backgroundColor: '#e5e7eb',
        borderRadius: (theme as any).button?.borderRadius || (theme as any).visuals?.effects?.radius?.medium || '8px',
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