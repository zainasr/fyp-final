'use client';

import React from 'react';
import { ButtonStyles } from '../types/styles';
import { defaultTheme } from '../config/defaultTheme';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  styles?: ButtonStyles;
  className?: string;
}

export default function Button({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  size = 'medium',
  styles = defaultTheme.button,
  className = ''
}: ButtonProps) {
  
  // Size variations
  const sizeStyles = {
    small: { padding: `${defaultTheme.sizing.spacing.xs} ${defaultTheme.sizing.spacing.md}`, fontSize: defaultTheme.sizing.textSizes.sm },
    medium: { padding: styles.padding, fontSize: defaultTheme.sizing.textSizes.buttonText },
    large: { padding: `${defaultTheme.sizing.spacing.md} ${defaultTheme.sizing.spacing.xl}`, fontSize: defaultTheme.sizing.textSizes.lg }
  };
  
  // Variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: 'transparent',
          color: styles.backgroundColor,
          border: `2px solid ${styles.backgroundColor}`
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: styles.backgroundColor,
          border: `1px solid ${styles.backgroundColor}`
        };
      default:
        return {
          backgroundColor: styles.backgroundColor,
          color: styles.color,
          border: styles.border
        };
    }
  };
  
  const variantStyles = getVariantStyles();
  const currentSizeStyles = sizeStyles[size];
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        ...variantStyles,
        padding: currentSizeStyles.padding,
        fontSize: currentSizeStyles.fontSize,
        borderRadius: styles.borderRadius,
        fontWeight: defaultTheme.sizing.fontWeights.semibold,
        cursor: disabled ? 'not-allowed' : styles.cursor,
        transition: styles.transition,
        fontFamily: 'inherit',
        outline: 'none',
        opacity: disabled ? 0.6 : 1,
        transform: 'translateY(0)',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        width: '100%'
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
      }}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(1px)';
        }
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-1px)';
        }
      }}
    >
      {children}
    </button>
  );
}