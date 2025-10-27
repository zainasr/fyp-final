// theme2-modern/sections/cart/CartItemsSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface CartItemsSectionProps {
  theme: Theme2;
  cartItems: any[];
  updateQuantity: (itemId: number, newQuantity: number) => void;
  removeItem: (itemId: number) => void;
}

export default function CartItemsSection({
  theme,
  cartItems,
  updateQuantity,
  removeItem
}: CartItemsSectionProps) {
  const config = theme.pages.cart.items;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: config.gap
    }}>
      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            background: config.background,
            padding: config.padding,
            borderRadius: config.borderRadius,
            boxShadow: theme.visuals.effects.shadows.small,
            display: 'grid',
            gridTemplateColumns: 'clamp(80px, 15vw, 120px) 1fr auto',
            gap: 'clamp(1rem, 2vw, 1.5rem)',
            alignItems: 'center',
            transition: theme.visuals.effects.transitions.normal
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.medium;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = theme.visuals.effects.shadows.small;
          }}
        >
          {/* Product Image */}
          <div style={{
            position: 'relative',
            width: '100%',
            paddingTop: '100%',
            borderRadius: theme.visuals.effects.radius.small,
            overflow: 'hidden',
            background: theme.visuals.colors.background.alt
          }}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Product Info */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(0.5rem, 1vw, 0.75rem)',
            minWidth: 0
          }}>
            <h3 style={{
              fontSize: theme.visuals.typography.sizes.heading,
              fontWeight: theme.visuals.typography.weights.semibold,
              fontFamily: theme.visuals.typography.fonts.heading,
              color: theme.visuals.colors.text.primary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {item.name}
            </h3>
            <p style={{
              fontSize: theme.visuals.typography.sizes.small,
              color: theme.visuals.colors.text.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              {item.category}
            </p>
            <p style={{
              fontSize: theme.visuals.typography.sizes.heading,
              fontWeight: theme.visuals.typography.weights.bold,
              color: theme.visuals.colors.brand.secondary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              ${item.price.toFixed(2)}
            </p>
          </div>

          {/* Quantity Controls & Remove */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            alignItems: 'flex-end'
          }}>
            {/* Quantity Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: theme.visuals.colors.background.alt,
              padding: '0.5rem',
              borderRadius: theme.visuals.effects.radius.small
            }}>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  width: '2rem',
                  height: '2rem',
                  border: 'none',
                  background: theme.visuals.colors.background.main,
                  color: theme.visuals.colors.text.primary,
                  borderRadius: theme.visuals.effects.radius.small,
                  cursor: 'pointer',
                  fontSize: theme.visuals.typography.sizes.body,
                  fontWeight: theme.visuals.typography.weights.bold,
                  transition: theme.visuals.effects.transitions.fast,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.brand.secondary;
                  e.currentTarget.style.color = theme.visuals.colors.text.inverse;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.background.main;
                  e.currentTarget.style.color = theme.visuals.colors.text.primary;
                }}
              >
                −
              </button>
              <span style={{
                fontSize: theme.visuals.typography.sizes.body,
                fontWeight: theme.visuals.typography.weights.semibold,
                fontFamily: theme.visuals.typography.fonts.body,
                minWidth: '2rem',
                textAlign: 'center'
              }}>
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  width: '2rem',
                  height: '2rem',
                  border: 'none',
                  background: theme.visuals.colors.background.main,
                  color: theme.visuals.colors.text.primary,
                  borderRadius: theme.visuals.effects.radius.small,
                  cursor: 'pointer',
                  fontSize: theme.visuals.typography.sizes.body,
                  fontWeight: theme.visuals.typography.weights.bold,
                  transition: theme.visuals.effects.transitions.fast,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.brand.secondary;
                  e.currentTarget.style.color = theme.visuals.colors.text.inverse;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme.visuals.colors.background.main;
                  e.currentTarget.style.color = theme.visuals.colors.text.primary;
                }}
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <p style={{
              fontSize: theme.visuals.typography.sizes.body,
              fontWeight: theme.visuals.typography.weights.semibold,
              color: theme.visuals.colors.text.primary,
              fontFamily: theme.visuals.typography.fonts.body
            }}>
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            {/* Remove Button */}
            <button
              onClick={() => removeItem(item.id)}
              style={{
                padding: '0.5rem 1rem',
                background: 'transparent',
                color: theme.visuals.colors.state.error,
                border: `1px solid ${theme.visuals.colors.state.error}`,
                borderRadius: theme.visuals.effects.radius.small,
                fontSize: theme.visuals.typography.sizes.small,
                fontFamily: theme.visuals.typography.fonts.body,
                cursor: 'pointer',
                transition: theme.visuals.effects.transitions.fast
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.visuals.colors.state.error;
                e.currentTarget.style.color = theme.visuals.colors.text.inverse;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = theme.visuals.colors.state.error;
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}