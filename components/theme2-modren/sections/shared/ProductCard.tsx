// theme2-modern/sections/shared/ProductCard.tsx
import React from 'react';
import Link from 'next/link';
import { Theme2 } from '../../types/styles';

interface ProductCardProps {
  product: any;
  theme: Theme2;
  storeName: string;
}

export default function ProductCard({ product, theme, storeName }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Link href={`/${storeName}/preview/products/${product.id}`}>
      <div style={{
        background: theme.components.card.background,
        borderRadius: theme.components.card.borderRadius,
        overflow: 'hidden',
        transition: theme.visuals.effects.transitions.normal,
        cursor: 'pointer',
        boxShadow: theme.components.card.shadow,
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = theme.components.card.hover.transform;
        e.currentTarget.style.boxShadow = theme.components.card.hover.shadow;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = theme.components.card.shadow;
      }}>
        {/* Image */}
        <div style={{
          position: 'relative',
          width: '100%',
          paddingTop: '125%',
          background: theme.visuals.colors.background.alt,
          overflow: 'hidden'
        }}>
          {product.image_url ? (
            <img 
              src={product.image_url} 
              alt={product.name}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: theme.visuals.effects.transitions.normal
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            />
          ) : (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(2rem, 5vw, 3rem)'
            }}>
              📦
            </div>
          )}
          
          {/* Featured Badge */}
          {product.is_featured && (
            <div style={{
              position: 'absolute',
              top: 'clamp(0.5rem, 1vw, 0.75rem)',
              right: 'clamp(0.5rem, 1vw, 0.75rem)',
              background: theme.visuals.colors.brand.secondary,
              color: theme.visuals.colors.text.inverse,
              padding: 'clamp(0.25rem, 0.5vw, 0.5rem) clamp(0.75rem, 1.5vw, 1rem)',
              borderRadius: theme.visuals.effects.radius.small,
              fontSize: theme.visuals.typography.sizes.small,
              fontWeight: theme.visuals.typography.weights.semibold,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              ✨ Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{
          padding: theme.components.card.padding,
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Category */}
          {product.category_name && (
            <div style={{
              fontSize: theme.visuals.typography.sizes.small,
              color: theme.visuals.colors.text.secondary,
              marginBottom: 'clamp(0.25rem, 0.5vw, 0.5rem)',
              fontFamily: theme.visuals.typography.fonts.body,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {product.category_name}
            </div>
          )}

          {/* Name */}
          <h3 style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
            fontWeight: theme.visuals.typography.weights.semibold,
            color: theme.visuals.colors.text.primary,
            marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
            fontFamily: theme.visuals.typography.fonts.heading,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            flex: 1
          }}>
            {product.name}
          </h3>

          {/* Description */}
          {product.description && (
            <p style={{
              fontSize: theme.visuals.typography.sizes.small,
              color: theme.visuals.colors.text.secondary,
              marginBottom: 'clamp(0.75rem, 1.5vw, 1rem)',
              fontFamily: theme.visuals.typography.fonts.body,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {product.description}
            </p>
          )}

          {/* Price & Stock */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 'auto'
          }}>
            <div style={{
              fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
              fontWeight: theme.visuals.typography.weights.bold,
              color: theme.visuals.colors.brand.secondary,
              fontFamily: theme.visuals.typography.fonts.heading
            }}>
              {formatPrice(product.price)}
            </div>
            {product.stock_quantity !== undefined && (
              <div style={{
                fontSize: theme.visuals.typography.sizes.small,
                color: product.stock_quantity > 0 
                  ? theme.visuals.colors.state.success 
                  : theme.visuals.colors.state.error,
                fontWeight: theme.visuals.typography.weights.medium,
                fontFamily: theme.visuals.typography.fonts.body
              }}>
                {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : 'Out of stock'}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}