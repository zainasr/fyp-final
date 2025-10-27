// theme2-modern/sections/cart/CartSummarySection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface CartSummarySectionProps {
  theme: Theme2;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export default function CartSummarySection({
  theme,
  subtotal,
  shipping,
  tax,
  total
}: CartSummarySectionProps) {
  const config = theme.pages.cart.summary;

  return (
    <div style={{
      position: config.sticky ? 'sticky' : 'relative',
      top: config.top,
      background: config.background,
      padding: config.padding,
      borderRadius: config.borderRadius,
      boxShadow: theme.visuals.effects.shadows.large,
      color: theme.visuals.colors.text.inverse
    }}>
      <h2 style={{
        fontSize: theme.visuals.typography.sizes.heading,
        fontWeight: theme.visuals.typography.weights.bold,
        fontFamily: theme.visuals.typography.fonts.heading,
        marginBottom: 'clamp(1.5rem, 3vw, 2rem)',
        paddingBottom: '1rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        Order Summary
      </h2>

      {/* Summary Items */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: 'clamp(1.5rem, 3vw, 2rem)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: theme.visuals.typography.sizes.body,
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: theme.visuals.typography.sizes.body,
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          <span>Shipping:</span>
          <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
        </div>

        {shipping > 0 && (
          <p style={{
            fontSize: theme.visuals.typography.sizes.small,
            opacity: 0.8,
            fontFamily: theme.visuals.typography.fonts.body,
            fontStyle: 'italic'
          }}>
            Free shipping on orders over $50
          </p>
        )}

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: theme.visuals.typography.sizes.body,
          fontFamily: theme.visuals.typography.fonts.body
        }}>
          <span>Tax (8%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: theme.visuals.typography.sizes.heading,
          fontWeight: theme.visuals.typography.weights.bold,
          fontFamily: theme.visuals.typography.fonts.heading,
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          marginTop: '0.5rem'
        }}>
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button style={{
        width: '100%',
        padding: theme.components.button.sizes.medium.padding,
        fontSize: theme.components.button.sizes.medium.fontSize,
        background: theme.visuals.colors.text.inverse,
        color: theme.visuals.colors.text.primary,
        border: 'none',
        borderRadius: theme.visuals.effects.radius.medium,
        fontWeight: theme.visuals.typography.weights.bold,
        cursor: 'pointer',
        transition: theme.visuals.effects.transitions.normal,
        fontFamily: theme.visuals.typography.fonts.body,
        marginBottom: '1rem'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 255, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}>
        Proceed to Checkout
      </button>

      {/* Security Badge */}
      <div style={{
        textAlign: 'center',
        fontSize: theme.visuals.typography.sizes.small,
        opacity: 0.8,
        fontFamily: theme.visuals.typography.fonts.body,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem'
      }}>
        <span>🔒</span>
        <span>Secure Checkout</span>
      </div>
    </div>
  );
}