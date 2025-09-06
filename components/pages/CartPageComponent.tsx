'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import Button from '../Button';

export default function CartPageComponent() {
  const { theme } = usePreviewTheme();
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();
  const params = useParams();
  const storeName = params.storename as string;
  const baseUrl = `/${storeName}/preview`;
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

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
      window.location.href = data.url as string;
    } catch (e: any) {
      setCheckoutError(e.message);
    } finally {
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div style={{
        padding: theme.pageSection.padding,
        backgroundColor: theme.pageSection.backgroundColor,
        background: theme.pageSection.background,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          backgroundColor: theme.card.backgroundColor,
          borderRadius: theme.card.borderRadius,
          padding: theme.card.padding,
          textAlign: 'center',
          boxShadow: theme.card.boxShadow,
          border: theme.card.border,
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            fontSize: theme.sizing.textSizes['3xl'],
            marginBottom: theme.sizing.spacing.lg
          }}>
            🛒
          </div>
          <h1 style={{
            fontSize: theme.sizing.textSizes['2xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: theme.sizing.spacing.md,
            color: theme.typography.color
          }}>
            Your Cart is Empty
          </h1>
          <p style={{
            color: theme.categoryCard.descriptionColor,
            marginBottom: theme.sizing.spacing.xl,
            fontSize: theme.sizing.textSizes.lg,
            lineHeight: theme.typography.lineHeight
          }}>
            Looks like you haven't added any items to your cart yet.
          </p>
          <div style={{
            display: 'flex',
            gap: theme.sizing.spacing.md,
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href={`${baseUrl}/shop`}>
              <Button variant="primary" size="large">
                Start Shopping
              </Button>
            </Link>
            <Link href={baseUrl}>
              <Button variant="outline" size="large">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: theme.pageSection.padding,
      backgroundColor: theme.pageSection.backgroundColor,
      background: theme.pageSection.background,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: theme.container.maxWidth,
        margin: theme.container.margin
      }}>
        {/* Page Header */}
        <div style={{
          marginBottom: theme.sizing.spacing['3xl']
        }}>
          <h1 style={{
            fontSize: theme.sizing.textSizes['4xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: theme.sizing.spacing.sm,
            color: theme.typography.color
          }}>
            Shopping Cart
          </h1>
          <p style={{
            color: theme.categoryCard.descriptionColor,
            fontSize: theme.sizing.textSizes.lg
          }}>
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: theme.sizing.spacing.xl,
          alignItems: 'start'
        }} className="cart-layout">
          {/* Cart Items */}
          <div style={{
            backgroundColor: theme.card.backgroundColor,
            borderRadius: theme.card.borderRadius,
            padding: theme.card.padding,
            boxShadow: theme.card.boxShadow,
            border: theme.card.border
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: theme.sizing.spacing.xl,
              paddingBottom: theme.sizing.spacing.md,
              borderBottom: `1px solid ${theme.card.border}`
            }}>
              <h2 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.semibold,
                color: theme.typography.color,
                margin: 0
              }}>
                Cart Items
              </h2>
              <Button
                onClick={clearCart}
                variant="outline"
                size="small"
                styles={{
                  ...theme.button,
                  backgroundColor: 'transparent',
                  color: '#dc3545',
                  border: '1px solid #dc3545'
                }}
              >
                Clear Cart
              </Button>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.sizing.spacing.lg
            }}>
              {items.map((item) => (
                <div key={item.product.id} style={{
                  display: 'flex',
                  gap: theme.sizing.spacing.md,
                  padding: theme.sizing.spacing.lg,
                  border: theme.card.border,
                  borderRadius: theme.card.borderRadius,
                  backgroundColor: theme.pageSection.backgroundColor
                }}>
                  {/* Product Image */}
                  <div style={{
                    width: '100px',
                    height: '100px',
                    backgroundColor: theme.pageSection.backgroundColor,
                    borderRadius: theme.card.borderRadius,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: theme.categoryCard.descriptionColor,
                    fontSize: theme.sizing.textSizes.xs,
                    textAlign: 'center',
                    flexShrink: 0
                  }}>
                    Product Image
                  </div>
                  
                  {/* Product Details */}
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: theme.sizing.textSizes.lg,
                        fontWeight: theme.sizing.fontWeights.semibold,
                        marginBottom: theme.sizing.spacing.xs,
                        color: theme.typography.color
                      }}>
                        {item.product.name}
                      </h3>
                      <p style={{
                        color: theme.categoryCard.descriptionColor,
                        fontSize: theme.sizing.textSizes.sm,
                        marginBottom: theme.sizing.spacing.xs
                      }}>
                        {item.product.category}
                      </p>
                      <p style={{
                        fontSize: theme.sizing.textSizes.lg,
                        fontWeight: theme.sizing.fontWeights.bold,
                        color: theme.categoryCard.titleColor,
                        margin: 0
                      }}>
                        ${typeof item.product.price === 'number' ? item.product.price.toFixed(2) : parseFloat(item.product.price || '0').toFixed(2)}
                      </p>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '1rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: theme.sizing.spacing.xs
                      }}>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: theme.button.borderRadius,
                            border: theme.button.border,
                            backgroundColor: theme.button.backgroundColor,
                            color: theme.button.color,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: theme.sizing.textSizes.base,
                            fontWeight: theme.sizing.fontWeights.bold
                          }}
                        >
                          -
                        </button>
                        <span style={{
                          minWidth: '40px',
                          textAlign: 'center',
                          fontSize: theme.sizing.textSizes.base,
                          fontWeight: theme.sizing.fontWeights.semibold,
                          color: theme.typography.color
                        }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: theme.button.borderRadius,
                            border: theme.button.border,
                            backgroundColor: theme.button.backgroundColor,
                            color: theme.button.color,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: theme.sizing.textSizes.base,
                            fontWeight: theme.sizing.fontWeights.bold
                          }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: theme.sizing.spacing.md
                        }}>
                        <span style={{
                          fontSize: theme.sizing.textSizes.base,
                          fontWeight: theme.sizing.fontWeights.semibold,
                          color: theme.typography.color
                        }}>
                          Subtotal: ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#dc3545',
                            cursor: 'pointer',
                            fontSize: theme.sizing.textSizes.xl,
                            padding: theme.sizing.spacing.xs
                          }}
                          title="Remove item"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div style={{
            backgroundColor: theme.card.backgroundColor,
            borderRadius: theme.card.borderRadius,
            padding: theme.card.padding,
            boxShadow: theme.card.boxShadow,
            border: theme.card.border,
            position: 'sticky',
            top: theme.sizing.spacing.xl
          }}>
            <h2 style={{
              fontSize: theme.sizing.textSizes.xl,
              fontWeight: theme.sizing.fontWeights.semibold,
              marginBottom: theme.sizing.spacing.lg,
              color: theme.typography.color
            }}>
              Order Summary
            </h2>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.sizing.spacing.md,
              marginBottom: theme.sizing.spacing.lg
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: theme.categoryCard.descriptionColor }}>Subtotal ({totalItems} items)</span>
                <span style={{ fontWeight: theme.sizing.fontWeights.semibold }}>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div style={{
              borderTop: `2px solid ${theme.card.border}`,
              paddingTop: theme.sizing.spacing.md,
              marginBottom: theme.sizing.spacing.xl
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  color: theme.typography.color
                }}>
                  Total
                </span>
                <span style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  color: theme.categoryCard.titleColor
                }}>
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.sizing.spacing.md
            }}>
              <Button variant="primary" size="large" onClick={handleCheckout} disabled={checkingOut}>
                {checkingOut ? 'Redirecting…' : 'Proceed to Checkout'}
              </Button>
              {checkoutError && (
                <div style={{ color: '#dc3545', fontSize: theme.sizing.textSizes.sm }}>{checkoutError}</div>
              )}
              <Link href={`${baseUrl}/shop`}>
                <Button variant="outline" size="medium">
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