'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { defaultTheme } from '../../config/defaultTheme';
import Button from '../../components/Button';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();
  
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08; // 8% tax
  const finalTotal = totalPrice + shipping + tax;
  
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div style={{
        padding: '4rem 2rem',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '4rem 2rem',
          textAlign: 'center',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            fontSize: defaultTheme.sizing.textSizes['4xl'],
            marginBottom: '1.5rem'
          }}>
            🛒
          </div>
          <h1 style={{
            fontSize: defaultTheme.sizing.textSizes['2xl'],
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            marginBottom: '1rem',
            color: '#333'
          }}>
            Your Cart is Empty
          </h1>
          <p style={{
            color: '#666',
            marginBottom: '2rem',
            fontSize: defaultTheme.sizing.textSizes.lg
          }}>
            Looks like you haven't added any items to your cart yet.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href="/shop">
              <Button variant="primary" size="large">
                Start Shopping
              </Button>
            </Link>
            <Link href="/">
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
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Page Header */}
        <div style={{
          marginBottom: '3rem'
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            marginBottom: '0.5rem',
            color: '#333'
          }}>
            Shopping Cart
          </h1>
          <p style={{
            color: '#666',
            fontSize: defaultTheme.sizing.textSizes.lg
          }}>
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '2rem',
          alignItems: 'start'
        }} className="cart-layout">
          {/* Cart Items */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #e9ecef'
            }}>
              <h2 style={{
                fontSize: defaultTheme.sizing.textSizes.xl,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                color: '#333',
                margin: 0
              }}>
                Cart Items
              </h2>
              <Button
                onClick={clearCart}
                variant="outline"
                size="small"
                styles={{
                  ...defaultTheme.button,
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
              gap: '1.5rem'
            }}>
              {items.map((item) => (
                <div key={item.product.id} style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem',
                  border: '1px solid #e9ecef',
                  borderRadius: '8px',
                  backgroundColor: '#f8f9fa'
                }}>
                  {/* Product Image */}
                  <div style={{
                    width: '100px',
                    height: '100px',
                    backgroundColor: '#e9ecef',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6c757d',
                    fontSize: defaultTheme.sizing.textSizes.xs,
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
                        fontSize: defaultTheme.sizing.textSizes.lg,
                        fontWeight: defaultTheme.sizing.fontWeights.semibold,
                        marginBottom: '0.5rem',
                        color: '#333'
                      }}>
                        {item.product.name}
                      </h3>
                      <p style={{
                        color: '#666',
                        fontSize: defaultTheme.sizing.textSizes.sm,
                        marginBottom: '0.5rem'
                      }}>
                        {item.product.category}
                      </p>
                      <p style={{
                        fontSize: defaultTheme.sizing.textSizes.lg,
                        fontWeight: defaultTheme.sizing.fontWeights.bold,
                        color: '#007bff',
                        margin: 0
                      }}>
                        ${item.product.price.toFixed(2)}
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
                        gap: '0.5rem'
                      }}>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '4px',
                            border: '1px solid #dee2e6',
                            backgroundColor: 'white',
                            color: '#333',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: defaultTheme.sizing.textSizes.base,
                            fontWeight: defaultTheme.sizing.fontWeights.bold
                          }}
                        >
                          -
                        </button>
                        <span style={{
                          minWidth: '40px',
                          textAlign: 'center',
                          fontSize: defaultTheme.sizing.textSizes.base,
                          fontWeight: defaultTheme.sizing.fontWeights.semibold
                        }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '4px',
                            border: '1px solid #dee2e6',
                            backgroundColor: 'white',
                            color: '#333',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: defaultTheme.sizing.textSizes.base,
                            fontWeight: defaultTheme.sizing.fontWeights.bold
                          }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                      }}>
                        <span style={{
                          fontSize: defaultTheme.sizing.textSizes.base,
                          fontWeight: defaultTheme.sizing.fontWeights.semibold,
                          color: '#333'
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
                            fontSize: defaultTheme.sizing.textSizes.xl,
                            padding: '0.25rem'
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
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            position: 'sticky',
            top: '2rem'
          }}>
            <h2 style={{
              fontSize: defaultTheme.sizing.textSizes.xl,
              fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '1.5rem',
              color: '#333'
            }}>
              Order Summary
            </h2>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: '#666' }}>Subtotal ({totalItems} items)</span>
                <span style={{ fontWeight: defaultTheme.sizing.fontWeights.semibold }}>${totalPrice.toFixed(2)}</span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: '#666' }}>Shipping</span>
                <span style={{ fontWeight: defaultTheme.sizing.fontWeights.semibold, color: shipping === 0 ? '#28a745' : '#333' }}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: '#666' }}>Tax</span>
                <span style={{ fontWeight: defaultTheme.sizing.fontWeights.semibold }}>${tax.toFixed(2)}</span>
              </div>
              
              {totalPrice < 100 && (
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#fff3cd',
                  border: '1px solid #ffeaa7',
                  borderRadius: '6px',
                  fontSize: defaultTheme.sizing.textSizes.sm,
                  color: '#856404'
                }}>
                  💡 Add ${(100 - totalPrice).toFixed(2)} more for free shipping!
                </div>
              )}
            </div>
            
            <div style={{
              borderTop: '2px solid #e9ecef',
              paddingTop: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: defaultTheme.sizing.textSizes.xl,
                  fontWeight: defaultTheme.sizing.fontWeights.bold,
                  color: '#333'
                }}>
                  Total
                </span>
                <span style={{
                  fontSize: defaultTheme.sizing.textSizes.xl,
                  fontWeight: defaultTheme.sizing.fontWeights.bold,
                  color: '#007bff'
                }}>
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <Button variant="primary" size="large">
                Proceed to Checkout
              </Button>
              <Link href="/shop">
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