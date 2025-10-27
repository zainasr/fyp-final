import React from 'react';
import { Theme2 } from '../../types/styles';


interface LoadingSpinnerProps {
    theme: Theme2;
  }
  
export default function LoadingSpinner({ theme }: LoadingSpinnerProps) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme?.visuals?.colors?.background?.main || '#FFFFFF',
      padding: '1rem'
    }}>
      <div style={{
        textAlign: 'center',
        color: theme?.visuals?.colors?.text?.secondary || '#666666'
      }}>
        <div style={{
          width: 'clamp(40px, 8vw, 60px)',
          height: 'clamp(40px, 8vw, 60px)',
          border: `4px solid ${theme?.visuals?.colors?.brand?.secondary || '#C9A87D'}`,
          borderTop: `4px solid ${theme?.visuals?.colors?.brand?.primary || '#1A1A1A'}`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 1rem'
        }}></div>
        <p style={{ 
          fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)',
          fontFamily: theme?.visuals?.typography?.fonts?.body
        }}>
          Loading...
        </p>
      </div>
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}



