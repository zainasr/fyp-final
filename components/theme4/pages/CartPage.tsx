// components/theme4/pages/CartPage.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../types/styles";

// Import shared components
import LoadingSpinner from "../sections/shared/LoadingSpinner";
import ErrorDisplay from "../sections/shared/ErrorDisplay";
import Topbar from "../sections/shared/Topbar";
import FontLoader from "../sections/shared/FontLoader";

export default function CartPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
  } = useCart();
  const params = useParams();
  const storeName = params.storename as string;
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Validate Theme4 structure
  const isValidTheme4 = !!(
    theme?.pages?.cart &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.cart &&
    theme?.layout
  );

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 50;
  const shipping = totalPrice >= freeShippingThreshold ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;
  const shippingProgress = Math.min((totalPrice / freeShippingThreshold) * 100, 100);

  // Loading state
  if (loading) {
    return (
      <div>
        <FontLoader />
        <LoadingSpinner theme={theme} />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div>
        <FontLoader />
        <ErrorDisplay theme={theme} error={error} />
      </div>
    );
  }

  // Validate theme structure
  if (!isValidTheme4) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f8f9fa",
        fontFamily: "Inter, sans-serif"
      }}>
        <div style={{
          textAlign: "center",
          padding: "2rem",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
        }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#dc3545" }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ color: "#666" }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
      </div>
    );
  }

  // Empty cart state
  if (items.length === 0) {
    return (
      <div>
        <FontLoader />
        <div
          style={{
            backgroundColor: theme?.visuals?.colors?.background?.main || "#FFFFFF",
            fontFamily: theme?.visuals?.typography?.fonts?.body || "sans-serif",
            minHeight: "100vh",
          }}
        >
          <Topbar theme={theme} storeName={storeName} />
          <div
            style={{
              minHeight: "80vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: theme.layout.container.padding,
            }}
          >
            <div
              style={{
                maxWidth: "600px",
                width: "100%",
                textAlign: "center",
                padding: "3rem",
                backgroundColor: theme.visuals.colors.background.alt,
                borderRadius: theme.visuals.effects.radius.large,
              }}
            >
              <div
                style={{
                  fontSize: theme.pages.cart.emptyState.iconSize,
                  marginBottom: "1.5rem",
                }}
              >
                {theme.pages.cart.emptyState.icon}
              </div>
              <h1
                style={{
                  fontSize: theme.visuals.typography.sizes.heading,
                  marginBottom: "1rem",
                  color: theme.visuals.colors.text.primary,
                  fontWeight: theme.visuals.typography.weights.bold,
                  fontFamily: theme.visuals.typography.fonts.heading,
                }}
              >
                {theme.pages.cart.emptyState.title}
              </h1>
              <p
                style={{
                  color: theme.visuals.colors.text.secondary,
                  marginBottom: "2rem",
                  fontSize: theme.visuals.typography.sizes.body,
                  lineHeight: "1.6",
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              >
                {theme.pages.cart.emptyState.description}
              </p>
              <Link href={`/${storeName}/preview/shop`}>
                <button
                  style={{
                    padding: theme.components.button.sizes.large.padding,
                    fontSize: theme.components.button.sizes.large.fontSize,
                    background: theme.components.button.variants.primary.background,
                    color: theme.components.button.variants.primary.color,
                    border: "none",
                    borderRadius: theme.visuals.effects.radius.medium,
                    fontWeight: theme.visuals.typography.weights.semibold,
                    cursor: "pointer",
                    transition: theme.visuals.effects.transitions.normal,
                    boxShadow: theme.visuals.effects.shadows.medium,
                    fontFamily: theme.visuals.typography.fonts.body,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      theme.components.button.variants.primary.hover;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      theme.components.button.variants.primary.background;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Start Shopping →
                </button>
              </Link>
            </div>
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
          product_id: i.product.id,
        })),
      };

      const res = await fetch(
        `/api/stores/by-name/${storeName}/checkout/session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Failed to start checkout");
      }

      window.location.href = data.url;
    } catch (e: any) {
      setCheckoutError(e.message);
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <div>
      <FontLoader />
      <div
        style={{
          backgroundColor: theme?.visuals?.colors?.background?.main || "#FFFFFF",
          fontFamily: theme?.visuals?.typography?.fonts?.body || "sans-serif",
          minHeight: "100vh",
        }}
      >
        <Topbar theme={theme} storeName={storeName} />

        {/* Header */}
        <div
          style={{
            padding: theme.pages.cart.header.padding,
            background: theme.pages.cart.header.background,
            borderBottom: `1px solid ${theme.visuals.colors.background.alt}`,
          }}
        >
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: theme.layout.container.padding,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <h1
                  style={{
                    fontSize: "clamp(2rem, 4vw, 2.5rem)",
                    color: theme.visuals.colors.text.primary,
                    fontWeight: theme.visuals.typography.weights.bold,
                    marginBottom: "0.5rem",
                    fontFamily: theme.visuals.typography.fonts.heading,
                  }}
                >
                  Shopping Cart
                </h1>
                <p
                  style={{
                    color: theme.visuals.colors.text.secondary,
                    fontSize: theme.visuals.typography.sizes.body,
                    fontFamily: theme.visuals.typography.fonts.body,
                  }}
                >
                  {totalItems} item{totalItems !== 1 ? "s" : ""}
                </p>
              </div>
              <Link href={`/${storeName}/preview/shop`}>
                <button
                  style={{
                    padding: theme.components.button.sizes.medium.padding,
                    fontSize: theme.components.button.sizes.medium.fontSize,
                    background: "transparent",
                    color: theme.visuals.colors.brand.primary,
                    border: `2px solid ${theme.visuals.colors.brand.primary}`,
                    borderRadius: theme.visuals.effects.radius.medium,
                    fontWeight: theme.visuals.typography.weights.semibold,
                    cursor: "pointer",
                    transition: theme.visuals.effects.transitions.normal,
                    fontFamily: theme.visuals.typography.fonts.body,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      theme.visuals.colors.brand.primary;
                    e.currentTarget.style.color = theme.visuals.colors.text.inverse;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color =
                      theme.visuals.colors.brand.primary;
                  }}
                >
                  ← Continue Shopping
                </button>
              </Link>
            </div>

            {/* Free Shipping Progress Bar */}
            {totalPrice < freeShippingThreshold && (
              <div
                style={{
                  padding: "1rem 1.5rem",
                  background: theme.visuals.colors.background.alt,
                  borderRadius: theme.visuals.effects.radius.medium,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.75rem",
                    fontSize: theme.visuals.typography.sizes.small,
                    fontWeight: theme.visuals.typography.weights.medium,
                    color: theme.visuals.colors.text.secondary,
                  }}
                >
                  <span>🚚 Free Shipping Progress</span>
                  <span>
                    ${(freeShippingThreshold - totalPrice).toFixed(2)} to go!
                  </span>
                </div>
                <div
                  style={{
                    height: theme.pages.cart.progressBar.height,
                    background: theme.pages.cart.progressBar.background,
                    borderRadius: theme.pages.cart.progressBar.borderRadius,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${shippingProgress}%`,
                      background: theme.pages.cart.progressBar.filledBackground,
                      borderRadius: theme.pages.cart.progressBar.borderRadius,
                      transition: theme.visuals.effects.transitions.normal,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Single Column Layout */}
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "2rem 1.5rem",
          }}
        >
          {/* Cart Items */}
          <div
            style={{
              background: theme.pages.cart.itemsList.background,
              padding: theme.pages.cart.itemsList.padding,
              borderRadius: theme.pages.cart.itemsList.borderRadius,
              marginBottom: "1.5rem",
              boxShadow: theme.visuals.effects.shadows.small,
            }}
          >
            {items.map((item, index) => (
              <div
                key={item.product.id}
                style={{
                  padding: theme.pages.cart.item.padding,
                  background: theme.pages.cart.item.background,
                  borderRadius: theme.pages.cart.item.borderRadius,
                  marginBottom:
                    index < items.length - 1 ? theme.pages.cart.itemsList.gap : "0",
                  display: "flex",
                  gap: "1.5rem",
                  alignItems: "center",
                }}
              >
                {/* Product Image */}
                <div
                  style={{
                    width: theme.pages.cart.item.imageSize,
                    height: theme.pages.cart.item.imageSize,
                    flexShrink: 0,
                    backgroundColor: theme.visuals.colors.background.main,
                    borderRadius: theme.visuals.effects.radius.small,
                    overflow: "hidden",
                  }}
                >
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2.5rem",
                      }}
                    >
                      📦
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: theme.visuals.typography.sizes.body,
                      color: theme.visuals.colors.text.primary,
                      fontWeight: theme.visuals.typography.weights.semibold,
                      fontFamily: theme.visuals.typography.fonts.heading,
                      margin: 0,
                    }}
                  >
                    {item.product.name}
                  </h3>
                  <p
                    style={{
                      color: theme.visuals.colors.brand.primary,
                      fontSize: "1.125rem",
                      fontWeight: theme.visuals.typography.weights.bold,
                      margin: 0,
                    }}
                  >
                    $
                    {typeof item.product.price === "number"
                      ? item.product.price.toFixed(2)
                      : item.product.price}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background: theme.visuals.colors.background.main,
                    padding: "0.5rem",
                    borderRadius: theme.visuals.effects.radius.small,
                  }}
                >
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        Math.max(1, item.quantity - 1)
                      )
                    }
                    disabled={item.quantity <= 1}
                    style={{
                      width: "32px",
                      height: "32px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: theme.visuals.colors.background.alt,
                      color: theme.visuals.colors.text.primary,
                      border: "none",
                      borderRadius: theme.visuals.effects.radius.small,
                      cursor: item.quantity > 1 ? "pointer" : "not-allowed",
                      fontWeight: theme.visuals.typography.weights.bold,
                      fontSize: "1.125rem",
                      opacity: item.quantity <= 1 ? 0.5 : 1,
                      transition: theme.visuals.effects.transitions.fast,
                    }}
                    onMouseEnter={(e) => {
                      if (item.quantity > 1) {
                        e.currentTarget.style.background =
                          theme.visuals.colors.brand.primary;
                        e.currentTarget.style.color =
                          theme.visuals.colors.text.inverse;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (item.quantity > 1) {
                        e.currentTarget.style.background =
                          theme.visuals.colors.background.alt;
                        e.currentTarget.style.color =
                          theme.visuals.colors.text.primary;
                      }
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontSize: theme.visuals.typography.sizes.body,
                      fontWeight: theme.visuals.typography.weights.semibold,
                      minWidth: "2rem",
                      textAlign: "center",
                      color: theme.visuals.colors.text.primary,
                    }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    style={{
                      width: "32px",
                      height: "32px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: theme.visuals.colors.background.alt,
                      color: theme.visuals.colors.text.primary,
                      border: "none",
                      borderRadius: theme.visuals.effects.radius.small,
                      cursor: "pointer",
                      fontWeight: theme.visuals.typography.weights.bold,
                      fontSize: "1.125rem",
                      transition: theme.visuals.effects.transitions.fast,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        theme.visuals.colors.brand.primary;
                      e.currentTarget.style.color =
                        theme.visuals.colors.text.inverse;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        theme.visuals.colors.background.alt;
                      e.currentTarget.style.color =
                        theme.visuals.colors.text.primary;
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  style={{
                    padding: "0.5rem",
                    backgroundColor: "transparent",
                    color: theme.visuals.colors.state.error,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.25rem",
                    transition: theme.visuals.effects.transitions.fast,
                    borderRadius: theme.visuals.effects.radius.small,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      theme.visuals.colors.state.error + "20";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary - Bottom Card */}
          <div
            style={{
              background: theme.pages.cart.summary.background,
              padding: theme.pages.cart.summary.padding,
              borderRadius: theme.pages.cart.summary.borderRadius,
              color: theme.visuals.colors.text.inverse,
              boxShadow: theme.visuals.effects.shadows.large,
            }}
          >
            <h2
              style={{
                fontSize: theme.visuals.typography.sizes.heading,
                fontWeight: theme.visuals.typography.weights.bold,
                marginBottom: "1.5rem",
                fontFamily: theme.visuals.typography.fonts.heading,
              }}
            >
              Order Summary
            </h2>

            <div
              style={{
                marginBottom: "1.5rem",
                paddingBottom: "1.5rem",
                borderBottom: "2px solid rgba(255,255,255,0.2)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                  fontSize: theme.visuals.typography.sizes.body,
                  opacity: 0.9,
                }}
              >
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                  fontSize: theme.visuals.typography.sizes.body,
                  opacity: 0.9,
                }}
              >
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span style={{ color: theme.visuals.colors.brand.accent }}>
                      FREE ✨
                    </span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                  fontSize: theme.visuals.typography.sizes.body,
                  opacity: 0.9,
                }}
              >
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "2rem",
                fontSize: "1.75rem",
                fontWeight: theme.visuals.typography.weights.bold,
              }}
            >
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              style={{
                width: "100%",
                padding: theme.components.button.sizes.large.padding,
                fontSize: theme.components.button.sizes.large.fontSize,
                background: checkingOut
                  ? "rgba(255,255,255,0.3)"
                  : theme.visuals.colors.text.inverse,
                color: checkingOut
                  ? theme.visuals.colors.text.inverse
                  : theme.visuals.colors.brand.primary,
                border: "none",
                borderRadius: theme.visuals.effects.radius.medium,
                fontWeight: theme.visuals.typography.weights.bold,
                cursor: checkingOut ? "not-allowed" : "pointer",
                transition: theme.visuals.effects.transitions.normal,
                boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                if (!checkingOut) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
                }
              }}
              onMouseLeave={(e) => {
                if (!checkingOut) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.2)";
                }
              }}
            >
              {checkingOut ? "⏳ Processing..." : "🔒 Secure Checkout"}
            </button>

            {checkoutError && (
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.75rem",
                  background: "rgba(239, 68, 68, 0.2)",
                  color: theme.visuals.colors.text.inverse,
                  borderRadius: theme.visuals.effects.radius.small,
                  fontSize: theme.visuals.typography.sizes.small,
                  textAlign: "center",
                }}
              >
                {checkoutError}
              </div>
            )}

            <div
              style={{
                textAlign: "center",
                fontSize: theme.visuals.typography.sizes.small,
                marginTop: "1rem",
                opacity: 0.8,
              }}
            >
              🔒 Secure SSL Encryption • Powered by Stripe
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}