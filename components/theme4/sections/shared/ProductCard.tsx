// components/theme4/sections/shared/ProductCard.tsx
"use client";

import React from "react";
import { Theme4 } from "../../types/styles";
import { useCart } from "@/context/CartContext";

// Product interface - CORRECTED to match your API
interface Product {
  id: string;
  name: string;
  description: string;
  price: number | string;
  image: string;  // Changed from image_url to image
  category?: string;
  stock?: number;
}

interface Theme4ProductCardProps {
  product: Product;
  theme: Theme4;
}

export default function Theme4ProductCard({
  product,
  theme,
}: Theme4ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    // Convert to the format CartContext expects
    const cartProduct = {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image, // Now using correct property
      category: product.category || "General",
      inStock: (product.stock ?? 1) > 0,
    };

    if (cartProduct.inStock) {
      addToCart(cartProduct as any);
    }
  };

  const price =
    typeof product.price === "number"
      ? product.price
      : parseFloat(product.price || "0");

  const isInStock = (product.stock ?? 1) > 0;

  return (
    <div
      style={{
        backgroundColor: theme.components.card.background,
        borderRadius: theme.visuals.effects.radius.large,
        boxShadow: theme.components.card.shadow,
        padding: "0",
        transition: theme.visuals.effects.transitions.normal,
        cursor: "pointer",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: "1px solid transparent",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          theme.components.card.hover.transform;
        e.currentTarget.style.boxShadow = theme.components.card.hover.shadow;
        e.currentTarget.style.borderColor = theme.visuals.colors.brand.primary;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = theme.components.card.shadow;
        e.currentTarget.style.borderColor = "transparent";
      }}
    >
      {/* Product Image */}
      <div
        style={{
          width: "100%",
          paddingTop: "100%",
          position: "relative",
          backgroundColor: theme.visuals.colors.background.alt,
          overflow: "hidden",
        }}
      >
        <img
          src={product.image || "https://via.placeholder.com/400x400?text=No+Image"}
          alt={product.name}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: theme.visuals.effects.transitions.slow,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        />

        {/* Out of Stock Badge */}
        {!isInStock && (
          <div
            style={{
              position: "absolute",
              top: "1rem",
              right: "1rem",
              backgroundColor: theme.visuals.colors.state.error,
              color: theme.visuals.colors.text.inverse,
              padding: "0.5rem 1rem",
              borderRadius: theme.visuals.effects.radius.small,
              fontSize: theme.visuals.typography.sizes.small,
              fontWeight: theme.visuals.typography.weights.bold,
              boxShadow: theme.visuals.effects.shadows.medium,
            }}
          >
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div
        style={{
          padding: theme.components.card.padding,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Category Badge */}
        {product.category && (
          <div
            style={{
              fontSize: theme.visuals.typography.sizes.small,
              color: theme.visuals.colors.brand.primary,
              fontWeight: theme.visuals.typography.weights.semibold,
              marginBottom: "0.5rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              fontFamily: theme.visuals.typography.fonts.body,
            }}
          >
            {product.category}
          </div>
        )}

        {/* Product Name */}
        <h3
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "1.125rem",
            fontWeight: theme.visuals.typography.weights.semibold,
            color: theme.visuals.colors.text.primary,
            lineHeight: "1.4",
            fontFamily: theme.visuals.typography.fonts.heading,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          style={{
            margin: "0 0 1rem 0",
            color: theme.visuals.colors.text.secondary,
            fontSize: theme.visuals.typography.sizes.small,
            lineHeight: "1.5",
            fontFamily: theme.visuals.typography.fonts.body,
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </p>

        {/* Price */}
        <div
          style={{
            fontSize: "1.5rem",
            fontWeight: theme.visuals.typography.weights.bold,
            color: theme.visuals.colors.brand.primary,
            marginBottom: "1rem",
            fontFamily: theme.visuals.typography.fonts.heading,
          }}
        >
          ${price.toFixed(2)}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!isInStock}
          style={{
            width: "100%",
            padding: theme.components.button.sizes.medium.padding,
            fontSize: theme.components.button.sizes.medium.fontSize,
            background: isInStock
              ? theme.components.button.variants.primary.background
              : theme.visuals.colors.text.secondary,
            color: theme.components.button.variants.primary.color,
            border: "none",
            borderRadius: theme.visuals.effects.radius.medium,
            fontWeight: theme.visuals.typography.weights.semibold,
            cursor: isInStock ? "pointer" : "not-allowed",
            transition: theme.visuals.effects.transitions.normal,
            fontFamily: theme.visuals.typography.fonts.body,
            opacity: isInStock ? 1 : 0.6,
          }}
          onMouseEnter={(e) => {
            if (isInStock) {
              e.currentTarget.style.background =
                theme.components.button.variants.primary.hover;
              e.currentTarget.style.transform = "translateY(-2px)";
            }
          }}
          onMouseLeave={(e) => {
            if (isInStock) {
              e.currentTarget.style.background =
                theme.components.button.variants.primary.background;
              e.currentTarget.style.transform = "translateY(0)";
            }
          }}
        >
          {isInStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}