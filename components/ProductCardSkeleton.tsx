'use client';

import React from 'react';
import { defaultTheme } from '../config/defaultTheme';

export default function ProductCardSkeleton() {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: defaultTheme.card.borderRadius,
      boxShadow: defaultTheme.card.boxShadow,
      padding: defaultTheme.card.padding,
      margin: defaultTheme.card.margin,
      border: defaultTheme.card.border,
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
        marginBottom: defaultTheme.sizing.spacing.md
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