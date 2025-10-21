'use client';

import React from 'react';
import { usePreviewTheme } from '../context/PreviewThemeProvider';

export default function ProductCardSkeleton() {
  const { theme } = usePreviewTheme();
  
  // Helper to safely access theme properties for both Theme1 and Theme2
  const getCardBackground = () => {
    return (theme as any)?.components?.card?.background || (theme as any)?.card?.backgroundColor || '#ffffff';
  };
  
  const getCardRadius = () => {
    return (theme as any)?.visuals?.effects?.radius?.medium || (theme as any)?.card?.borderRadius || '8px';
  };
  
  const getCardPadding = () => {
    return (theme as any)?.components?.card?.padding || (theme as any)?.card?.padding || '1.5rem';
  };
  
  const getCardShadow = () => {
    return (theme as any)?.visuals?.effects?.shadows?.medium || (theme as any)?.card?.boxShadow || '0 4px 12px rgba(0,0,0,0.1)';
  };
  
  const getCardMargin = () => {
    return (theme as any)?.card?.margin || '0';
  };
  
  const getCardBorder = () => {
    return (theme as any)?.card?.border || 'none';
  };

  return (
    <div style={{
      backgroundColor: getCardBackground(),
      borderRadius: getCardRadius(),
      boxShadow: getCardShadow(),
      padding: getCardPadding(),
      margin: getCardMargin(),
      border: getCardBorder(),
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      animation: 'pulse 1.5s ease-in-out infinite'
    }}>
      {/* Image Skeleton */}
      <div style={{
        width: '100%',
        height: '200px',
        backgroundColor: '#e5e7eb',
        borderRadius: '8px',
        marginBottom: '1rem'
      }} />
      
      {/* Title Skeleton */}
      <div style={{
        height: '20px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: '0.5rem',
        width: '80%'
      }} />
      
      {/* Description Skeleton */}
      <div style={{
        height: '16px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: '0.5rem',
        width: '100%'
      }} />
      <div style={{
        height: '16px',
        backgroundColor: '#e5e7eb',
        borderRadius: '4px',
        marginBottom: '1rem',
        width: '60%'
      }} />
      
      {/* Price and Category Skeleton */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: (theme as any).sizing?.spacing?.md || '1rem'
      }}>
        <div style={{
          height: '24px',
          backgroundColor: '#e5e7eb',
          borderRadius: '4px',
          width: '60px'
        }} />
        <div style={{
          height: '20px',
          backgroundColor: '#e5e7eb',
          borderRadius: '12px',
          width: '80px'
        }} />
      </div>
      
      {/* Button Skeleton */}
      <div style={{
        height: '40px',
        backgroundColor: '#e5e7eb',
        borderRadius: '8px',
        width: '100%'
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