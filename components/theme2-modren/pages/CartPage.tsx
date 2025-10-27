// theme2-modern/pages/CartPage.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { Theme2 } from '../types/styles';

// Section imports
import HeaderSection from '../sections/cart/HeaderSection';
import CartItemsSection from '../sections/cart/CartItemsSection';
import CartSummarySection from '../sections/cart/CartSummarySection';
import EmptyStateSection from '../sections/cart/EmptyStateSection';
import RecommendedProductsSection from '../sections/cart/RecommendedProductsSection';

// Shared components
import LoadingSpinner from '../sections/shared/LoadingSpinner';
import ErrorDisplay from '../sections/shared/ErrorDisplay';

export default function CartPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as unknown as Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // Mock cart items for preview (in real app, use context/state management)
  const [cartItems, setCartItems] = useState<any[]>([
    {
      id: 1,
      name: 'Premium Leather Wallet',
      price: 89.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
      category: 'Accessories'
    },
    {
      id: 2,
      name: 'Wireless Headphones',
      price: 149.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'Designer Sunglasses',
      price: 199.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      category: 'Accessories'
    }
  ]);

  const [recommendedProducts, setRecommendedProducts] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  const isValidTheme = !!(
    theme?.pages?.cart &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.cart &&
    theme?.layout
  );

  // Fetch recommended products
  useEffect(() => {
    const fetchRecommendedProducts = async () => {
      if (!storeName) return;

      try {
        setDataLoading(true);
        const response = await fetch(`/api/stores/by-name/${storeName}/products?limit=4`);
        const data = await response.json();

        if (data.success) {
          setRecommendedProducts(data.products);
        }

        setDataLoading(false);
      } catch (err) {
        console.error('Error fetching recommended products:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch data');
        setDataLoading(false);
      }
    };

    fetchRecommendedProducts();
  }, [storeName]);

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (itemId: number) => {
    setCartItems(items => items.filter(item => item.id !== itemId));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal > 50 ? 0 : 10;
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08; // 8% tax
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping() + calculateTax();
  };

  if (loading) {
    return <LoadingSpinner theme={theme} />;
  }

  if (error || dataError) {
    return <ErrorDisplay theme={theme} error={error || dataError || ''} storeName={storeName} />;
  }

  if (!isValidTheme) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        padding: '1rem'
      }}>
        <div style={{
          textAlign: 'center',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          maxWidth: '500px'
        }}>
          <h1 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
            marginBottom: '1rem', 
            color: '#dc3545' 
          }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ 
            color: '#666', 
            fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)' 
          }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme.visuals.colors.background.main,
      fontFamily: theme.visuals.typography.fonts.body,
      minHeight: '100vh'
    }}>
      <HeaderSection theme={theme} />

      {cartItems.length === 0 ? (
        <>
          <EmptyStateSection theme={theme} storeName={storeName} />
          <RecommendedProductsSection
            theme={theme}
            storeName={storeName}
            products={recommendedProducts}
            dataLoading={dataLoading}
          />
        </>
      ) : (
        <>
          <section style={{
            padding: 'clamp(2rem, 4vw, 3rem) 0'
          }}>
            <div style={{
              maxWidth: theme.layout.container.maxWidth,
              margin: '0 auto',
              padding: theme.layout.container.padding
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: theme.pages.cart.layout.gap
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(300px, 400px)',
                  gap: theme.pages.cart.layout.gap,
                  alignItems: 'start'
                }}>
                  <CartItemsSection
                    theme={theme}
                    cartItems={cartItems}
                    updateQuantity={updateQuantity}
                    removeItem={removeItem}
                  />

                  <CartSummarySection
                    theme={theme}
                    subtotal={calculateSubtotal()}
                    shipping={calculateShipping()}
                    tax={calculateTax()}
                    total={calculateTotal()}
                  />
                </div>
              </div>

              <style jsx>{`
                @media (max-width: 968px) {
                  div[style*="gridTemplateColumns: minmax(0, 1fr) minmax(300px, 400px)"] {
                    grid-template-columns: 1fr !important;
                  }
                }
              `}</style>
            </div>
          </section>

          <RecommendedProductsSection
            theme={theme}
            storeName={storeName}
            products={recommendedProducts}
            dataLoading={dataLoading}
          />
        </>
      )}
    </div>
  );
}