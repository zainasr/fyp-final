'use client';

import React from 'react';
import { Product, CardStyles } from '../types/styles';
import { defaultTheme } from '../config/defaultTheme';
import { useCart } from '../context/CartContext';
import Button from './Button';

interface ProductCardProps {
  product: Product;
  styles?: CardStyles;
}

export default function ProductCard({ product, styles = defaultTheme.card }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (product.inStock) {
      addToCart(product);
    }
  };

  return (
    <div style={{
      backgroundColor: styles.backgroundColor,
      borderRadius: styles.borderRadius,
      boxShadow: styles.boxShadow,
      padding: styles.padding,
      margin: styles.margin,
      border: styles.border,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = styles.boxShadow;
    }}
    >
      {/* Product Image */}
      <div style={{
        width: '100%',
        height: '200px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        marginBottom: defaultTheme.sizing.spacing.md,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '8px'
          }}
        />
        
        {/* Stock Status Badge */}
        {!product.inStock && (
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: '#dc3545',
            color: 'white',
            padding: `${defaultTheme.sizing.spacing.xs} ${defaultTheme.sizing.spacing.sm}`,
            borderRadius: '4px',
            fontSize: defaultTheme.sizing.textSizes.xs,
            fontWeight: defaultTheme.sizing.fontWeights.bold
          }}>
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          margin: '0 0 0.5rem 0',
          fontSize: defaultTheme.sizing.textSizes.lg,
          fontWeight: defaultTheme.sizing.fontWeights.semibold,
          color: '#333',
          lineHeight: '1.4'
        }}>
          {product.name}
        </h3>
        
        <p style={{
          margin: '0 0 1rem 0',
          color: '#666',
          fontSize: defaultTheme.sizing.textSizes.sm,
          lineHeight: '1.5',
          flex: 1
        }}>
          {product.description}
        </p>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: defaultTheme.sizing.spacing.md
        }}>
          <span style={{
            fontSize: defaultTheme.sizing.textSizes.xl,
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            color: '#007bff'
          }}>
            ${typeof product.price === 'number' ? product.price.toFixed(2) : parseFloat(product.price || '0').toFixed(2)}
          </span>
          
          <span style={{
            fontSize: defaultTheme.sizing.textSizes.xs,
            color: '#6c757d',
            backgroundColor: '#f8f9fa',
            padding: `${defaultTheme.sizing.spacing.xs} ${defaultTheme.sizing.spacing.sm}`,
            borderRadius: '12px'
          }}>
            {product.category}
          </span>
        </div>
        
        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          size="medium"
          variant="primary"
          styles={defaultTheme.button}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </div>
  );
}