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

  // Helper to get card styles from different theme structures
  const getCardStyles = () => {
    if ('components' in theme) {
      return theme.components.card;
    }
    return (theme as any).card || {};
  };

  // Helper to get sizing from different theme structures
  const getSizing = () => {
    if ('sizing' in theme) {
      return theme.sizing;
    }
    return (theme as any).sizing || {};
  };

  // Helper to get typography from different theme structures
  const getTypography = () => {
    if ('visuals' in theme && 'typography' in theme.visuals) {
      return theme.visuals.typography;
    }
    return (theme as any).typography || {};
  };

  // Helper to get button styles
  const getButtonStyles = () => {
    if ('components' in theme) {
      return theme.components.button;
    }
    return (theme as any).button || {};
  };

  const cardStyles = getCardStyles();
  const sizing = getSizing();
  const typography = getTypography();
  const buttonStyles = getButtonStyles();
  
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
        padding: '2rem',
        backgroundColor: '#f9f9f9',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div style={{
          backgroundColor: cardStyles?.background || cardStyles?.backgroundColor || '#ffffff',
          borderRadius: cardStyles?.borderRadius || '8px',
          padding: cardStyles?.padding || '2rem',
          textAlign: 'center',
          boxShadow: cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: cardStyles?.border || 'none',
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            fontSize: sizing?.textSizes?.['3xl'] || sizing?.sizes?.heading || '2rem',
            marginBottom: sizing?.spacing?.lg || '1rem'
          }}>
            🛒
          </div>
          <h1 style={{
            fontSize: sizing?.textSizes?.['2xl'] || sizing?.sizes?.subtitle || '1.5rem',
            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
            marginBottom: sizing?.spacing?.md || '0.75rem',
            color: typography?.color || '#333'
          }}>
            Your Cart is Empty
          </h1>
          <p style={{
            color: (theme as any)?.categoryCard?.descriptionColor || '#666',
            marginBottom: sizing?.spacing?.xl || '1.5rem',
            fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1rem',
            lineHeight: typography?.lineHeight || '1.6'
          }}>
            Looks like you haven't added any items to your cart yet.
          </p>
          <div style={{
            display: 'flex',
            gap: sizing?.spacing?.md || '0.75rem',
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
      padding: '2rem',
      backgroundColor: '#f9f9f9',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        maxWidth: (theme as any)?.container?.maxWidth || '1200px',
        margin: (theme as any)?.container?.margin || '0 auto'
      }}>
        {/* Page Header */}
        <div style={{
          marginBottom: sizing?.spacing?.['3xl'] || '3rem'
        }}>
          <h1 style={{
            fontSize: sizing?.textSizes?.['4xl'] || sizing?.sizes?.title || '2.5rem',
            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
            marginBottom: sizing?.spacing?.sm || '0.5rem',
            color: typography?.color || '#333'
          }}>
            Shopping Cart
          </h1>
          <p style={{
            color: (theme as any)?.categoryCard?.descriptionColor || '#666',
            fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1rem'
          }}>
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: sizing?.spacing?.xl || '1.5rem',
          alignItems: 'start'
        }} className="cart-layout">
          {/* Cart Items */}
          <div style={{
            backgroundColor: cardStyles?.background || cardStyles?.backgroundColor || '#ffffff',
            borderRadius: cardStyles?.borderRadius || '8px',
            padding: cardStyles?.padding || '1.5rem',
            boxShadow: cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 6px rgba(0, 0, 0, 0.1)',
            border: cardStyles?.border || 'none'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: sizing?.spacing?.xl || '1.5rem',
              paddingBottom: sizing?.spacing?.md || '0.75rem',
              borderBottom: `1px solid ${cardStyles?.border || '#eee'}`
            }}>
              <h2 style={{
                fontSize: sizing?.textSizes?.xl || sizing?.sizes?.heading || '1.25rem',
                fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600',
                color: typography?.color || '#333',
                margin: 0
              }}>
                Cart Items
              </h2>
              <Button
                onClick={clearCart}
                variant="outline"
                size="small"
                styles={{
                  ...(theme as any).button,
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
              gap: sizing?.spacing?.lg || '1rem'
            }}>
              {items.map((item) => (
                <div key={item.product.id} style={{
                  display: 'flex',
                  gap: sizing?.spacing?.md || '0.75rem',
                  padding: sizing?.spacing?.lg || '1rem',
                  border: cardStyles?.border || '1px solid #eee',
                  borderRadius: cardStyles?.borderRadius || '8px',
                  backgroundColor: (theme as any)?.pageSection?.backgroundColor || '#f9f9f9'
                }}>
                  {/* Product Image */}
                  <div style={{
                    width: '100px',
                    height: '100px',
                    backgroundColor: (theme as any)?.pageSection?.backgroundColor || '#f9f9f9',
                    borderRadius: cardStyles?.borderRadius || '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: (theme as any)?.categoryCard?.descriptionColor || '#666',
                    fontSize: sizing?.textSizes?.xs || '0.75rem',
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
                        fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1rem',
                        fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600',
                        marginBottom: sizing?.spacing?.xs || '0.25rem',
                        color: typography?.color || '#333'
                      }}>
                        {item.product.name}
                      </h3>
                      <p style={{
                        color: (theme as any)?.categoryCard?.descriptionColor || '#666',
                        fontSize: sizing?.textSizes?.sm || sizing?.sizes?.small || '0.875rem',
                        marginBottom: sizing?.spacing?.xs || '0.25rem'
                      }}>
                        {item.product.category}
                      </p>
                      <p style={{
                        fontSize: sizing?.textSizes?.lg || sizing?.sizes?.body || '1rem',
                        fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
                        color: (theme as any)?.categoryCard?.titleColor || '#333',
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
                        gap: sizing?.spacing?.xs || '0.25rem'
                      }}>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: buttonStyles?.borderRadius || '4px',
                            border: buttonStyles?.border || '1px solid #ddd',
                            backgroundColor: buttonStyles?.backgroundColor || '#f0f0f0',
                            color: buttonStyles?.color || '#333',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: sizing?.textSizes?.base || '1rem',
                            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold'
                          }}
                        >
                          -
                        </button>
                        <span style={{
                          minWidth: '40px',
                          textAlign: 'center',
                          fontSize: sizing?.textSizes?.base || '1rem',
                          fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600',
                          color: typography?.color || '#333'
                        }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: buttonStyles?.borderRadius || '4px',
                            border: buttonStyles?.border || '1px solid #ddd',
                            backgroundColor: buttonStyles?.backgroundColor || '#f0f0f0',
                            color: buttonStyles?.color || '#333',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: sizing?.textSizes?.base || '1rem',
                            fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold'
                          }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: sizing?.spacing?.md || '0.75rem'
                        }}>
                        <span style={{
                          fontSize: sizing?.textSizes?.base || '1rem',
                          fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600',
                          color: typography?.color || '#333'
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
                            fontSize: sizing?.textSizes?.xl || '1.25rem',
                            padding: sizing?.spacing?.xs || '0.25rem'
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
            backgroundColor: cardStyles?.background || cardStyles?.backgroundColor || '#ffffff',
            borderRadius: cardStyles?.borderRadius || '8px',
            padding: cardStyles?.padding || '1.5rem',
            boxShadow: cardStyles?.shadow || cardStyles?.boxShadow || '0 4px 6px rgba(0, 0, 0, 0.1)',
            border: cardStyles?.border || 'none',
            position: 'sticky',
            top: sizing?.spacing?.xl || '1.5rem'
          }}>
            <h2 style={{
              fontSize: sizing?.textSizes?.xl || sizing?.sizes?.heading || '1.25rem',
              fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600',
              marginBottom: sizing?.spacing?.lg || '1rem',
              color: typography?.color || '#333'
            }}>
              Order Summary
            </h2>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: sizing?.spacing?.md || '0.75rem',
              marginBottom: sizing?.spacing?.lg || '1rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: (theme as any)?.categoryCard?.descriptionColor || '#666' }}>Subtotal ({totalItems} items)</span>
                <span style={{ fontWeight: sizing?.fontWeights?.semibold || typography?.weights?.semibold || '600' }}>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div style={{
              borderTop: `2px solid ${cardStyles?.border || '#eee'}`,
              paddingTop: sizing?.spacing?.md || '0.75rem',
              marginBottom: sizing?.spacing?.xl || '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: sizing?.textSizes?.xl || sizing?.sizes?.heading || '1.25rem',
                  fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
                  color: typography?.color || '#333'
                }}>
                  Total
                </span>
                <span style={{
                  fontSize: sizing?.textSizes?.xl || sizing?.sizes?.heading || '1.25rem',
                  fontWeight: sizing?.fontWeights?.bold || typography?.weights?.bold || 'bold',
                  color: (theme as any)?.categoryCard?.titleColor || '#333'
                }}>
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: sizing?.spacing?.md || '0.75rem'
            }}>
              <Button variant="primary" size="large" onClick={handleCheckout} disabled={checkingOut}>
                {checkingOut ? 'Redirecting…' : 'Proceed to Checkout'}
              </Button>
              {checkoutError && (
                <div style={{ color: '#dc3545', fontSize: sizing?.textSizes?.sm || sizing?.sizes?.small || '0.875rem' }}>{checkoutError}</div>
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