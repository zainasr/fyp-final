// theme2/pages/CartPage.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import Button from '@/components/Button';

export default function CartPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as unknown as import('../types/styles').Theme2;
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();
  const params = useParams();
  const storeName = params.storename as string;
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          color: theme.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme.visuals.colors.brand.primary}`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading cart...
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

  // Error state
  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme.components.card.padding,
          backgroundColor: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          boxShadow: theme.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme.visuals.colors.text.secondary,
            marginBottom: '1.5rem'
          }}>{error}</p>
          <Link href={`/${storeName}/preview`}>
            <Button variant="primary" size="large">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Empty cart state
  if (items.length === 0) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.visuals.colors.background.main,
        padding: theme.layout.section.padding.horizontal
      }}>
        <div style={{
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center',
          padding: theme.components.card.padding,
          backgroundColor: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          boxShadow: theme.visuals.effects.shadows.medium
        }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '1rem'
          }}>🛒</div>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.heading,
            marginBottom: '1rem',
            color: theme.visuals.colors.text.primary
          }}>
            {theme.content.cart.emptyTitle}
          </h1>
          <p style={{
            color: theme.visuals.colors.text.secondary,
            marginBottom: '2rem'
          }}>
            {theme.content.cart.emptyDescription}
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href={`/${storeName}/preview/shop`}>
              <Button variant="primary" size="large">
                Start Shopping
              </Button>
            </Link>
            <Link href={`/${storeName}/preview`}>
              <Button variant="outline" size="large">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Handle checkout
  async function handleCheckout() {
    try {
      setCheckingOut(true);
      setCheckoutError(null);

      const payload = {
        items: items.map((i) => ({
          name: i.product.name,
          quantity: i.quantity,
          unit_amount: Math.round(Number(i.product.price) * 100),
          image: i.product.image,
          product_id: i.product.id
        }))
      };

      const res = await fetch(`/api/stores/by-name/${storeName}/checkout/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Failed to start checkout');
      }
      
      window.location.href = data.url;
    } catch (e: any) {
      setCheckoutError(e.message);
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <div style={{
      backgroundColor: theme.visuals.colors.background.main,
      minHeight: '100vh',
      padding: theme.layout.section.padding.top
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        {/* Cart Header */}
        <div style={{
          marginBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            color: theme.visuals.colors.text.primary,
            marginBottom: '0.5rem'
          }}>Shopping Cart</h1>
          <p style={{
            color: theme.visuals.colors.text.secondary
          }}>{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
        </div>

        {/* Cart Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: theme.pages.cart.layout.columns,
          gap: theme.pages.cart.layout.gap
        }}>
          {/* Cart Items */}
          <div style={{
            backgroundColor: theme.components.card.background,
            padding: theme.components.card.padding,
            borderRadius: theme.visuals.effects.radius.medium,
            boxShadow: theme.components.card.shadow
          }}>
            {items.map((item) => (
              <div key={item.product.id} style={{
                display: 'flex',
                gap: '2rem',
                padding: '1.5rem',
                borderBottom: `1px solid ${theme.visuals.colors.text.secondary}`,
                marginBottom: '1rem'
              }}>
                {/* Product Image */}
                <div style={{
                  width: '120px',
                  height: '120px',
                  backgroundColor: theme.visuals.colors.background.alt,
                  borderRadius: theme.visuals.effects.radius.small
                }}>
                  {item.product.image && (
                    <img 
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: theme.visuals.effects.radius.small
                      }}
                    />
                  )}
                </div>

                {/* Product Details */}
                <div style={{
                  flex: 1
                }}>
                  <h3 style={{
                    fontSize: theme.visuals.typography.sizes.heading,
                    color: theme.visuals.colors.text.primary,
                    marginBottom: '0.5rem'
                  }}>{item.product.name}</h3>
                  <p style={{
                    color: theme.visuals.colors.text.secondary,
                    marginBottom: '1rem'
                  }}>${item.product.price}</p>

                  {/* Quantity Controls */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      style={{
                        padding: '0.5rem',
                        backgroundColor: theme.components.button.variants.secondary.background,
                        color: theme.components.button.variants.secondary.color,
                        border: theme.components.button.variants.secondary.border,
                        borderRadius: theme.visuals.effects.radius.small,
                        cursor: 'pointer'
                      }}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      style={{
                        padding: '0.5rem',
                        backgroundColor: theme.components.button.variants.secondary.background,
                        color: theme.components.button.variants.secondary.color,
                        border: theme.components.button.variants.secondary.border,
                        borderRadius: theme.visuals.effects.radius.small,
                        cursor: 'pointer'
                      }}
                    >+</button>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      style={{
                        marginLeft: 'auto',
                        padding: '0.5rem',
                        backgroundColor: 'transparent',
                        color: theme.visuals.colors.state.error,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{
            backgroundColor: theme.components.card.background,
            padding: theme.components.card.padding,
            borderRadius: theme.visuals.effects.radius.medium,
            boxShadow: theme.components.card.shadow,
            height: 'fit-content'
          }}>
            <h2 style={{
              fontSize: theme.visuals.typography.sizes.heading,
              color: theme.visuals.colors.text.primary,
              marginBottom: '2rem'
            }}>Order Summary</h2>

            <div style={{
              marginBottom: '2rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '1rem',
                borderTop: `1px solid ${theme.visuals.colors.text.secondary}`,
                fontWeight: 'bold'
              }}>
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <Button
                variant="primary"
                size="large"
                onClick={handleCheckout}
                disabled={checkingOut}
              >
                {checkingOut ? 'Processing...' : 'Checkout'}
              </Button>
              
              {checkoutError && (
                <p style={{
                  color: theme.visuals.colors.state.error,
                  textAlign: 'center'
                }}>{checkoutError}</p>
              )}

              <Link href={`/${storeName}/preview/shop`}>
                <Button variant="outline" size="large">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .cart-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}