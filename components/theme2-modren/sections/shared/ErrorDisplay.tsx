import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface ErrorDisplayProps {
  theme: Theme2;
  error: string;
  storeName?: string;
}

export default function ErrorDisplay({ theme, error, storeName }: ErrorDisplayProps) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme?.visuals?.colors?.background?.main || '#FFFFFF',
      padding: 'clamp(1rem, 3vw, 2rem)'
    }}>
      <div style={{
        textAlign: 'center',
        padding: 'clamp(2rem, 4vw, 3rem)',
        backgroundColor: theme?.visuals?.colors?.background?.main || '#FFFFFF',
        borderRadius: theme?.visuals?.effects?.radius?.large || '20px',
        boxShadow: theme?.visuals?.effects?.shadows?.medium || '0 4px 16px rgba(0,0,0,0.1)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <div style={{
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          marginBottom: '1rem'
        }}>⚠️</div>
        <h1 style={{
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          marginBottom: '1rem',
          color: theme?.visuals?.colors?.state?.error || '#D64545',
          fontFamily: theme?.visuals?.typography?.fonts?.heading,
          fontWeight: theme?.visuals?.typography?.weights?.bold
        }}>
          Oops! Something Went Wrong
        </h1>
        <p style={{
          color: theme?.visuals?.colors?.text?.secondary || '#666666',
          marginBottom: '2rem',
          fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)',
          fontFamily: theme?.visuals?.typography?.fonts?.body
        }}>
          {error}
        </p>
        <Link href={storeName ? `/${storeName}/preview` : '/'}>
          <button style={{
            padding: 'clamp(0.75rem, 1.5vw, 1rem) clamp(1.5rem, 3vw, 2rem)',
            background: theme?.components?.button?.variants?.primary?.background || '#C9A87D',
            color: theme?.components?.button?.variants?.primary?.color || '#FFFFFF',
            border: 'none',
            borderRadius: theme?.visuals?.effects?.radius?.medium || '12px',
            fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)',
            fontWeight: theme?.visuals?.typography?.weights?.semibold || 600,
            cursor: 'pointer',
            transition: theme?.visuals?.effects?.transitions?.normal,
            fontFamily: theme?.visuals?.typography?.fonts?.body
          }}>
            Return Home
          </button>
        </Link>
      </div>
    </div>
  );
}
