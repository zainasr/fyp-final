// components/theme4/sections/shared/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { usePreviewTheme } from "@/context/PreviewThemeProvider";
import { Theme4 } from "../../types/styles";

interface Theme4NavbarProps {
  storeName: string;
}

export default function Theme4Navbar({ storeName }: Theme4NavbarProps) {
  const { theme: rawTheme } = usePreviewTheme();
  const theme = rawTheme as Theme4;
  const { getTotalItems } = useCart();
  const router = useRouter();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const totalItems = getTotalItems();
  const basePath = `/${storeName}/preview`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`${basePath}/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsSearchOpen(false);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav
      style={{
        height: theme.navbar.height,
        background: theme.navbar.background,
        padding: theme.navbar.padding,
        boxShadow: isScrolled ? theme.navbar.shadow : "none",
        position: theme.navbar.sticky ? "sticky" : "relative",
        top: 0,
        zIndex: 1000,
        borderBottom: `1px solid ${theme.visuals.colors.background.alt}`,
        transition: theme.visuals.effects.transitions.normal,
        fontFamily: theme.visuals.typography.fonts.body,
      }}
    >
      <div
        style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: "0 auto",
          padding: theme.layout.container.padding,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        {/* Logo */}
        <Link
          href={basePath}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
            fontSize: theme.navbar.logo.fontSize,
            fontWeight: theme.navbar.logo.fontWeight,
            color: theme.navbar.logo.color,
            fontFamily: theme.visuals.typography.fonts.heading,
            transition: theme.visuals.effects.transitions.fast,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.8";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
          }}
        >
          <span style={{ fontSize: "1.75rem" }}>
            {theme.navbar.logo.icon}
          </span>
          <span>{storeName}</span>
        </Link>

        {/* Desktop Navigation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: theme.navbar.links.spacing,
          }}
          className="desktop-nav"
        >
          <Link
            href={basePath}
            style={{
              textDecoration: "none",
              color: theme.navbar.links.color,
              fontSize: theme.navbar.links.fontSize,
              fontWeight: theme.navbar.links.fontWeight,
              transition: theme.visuals.effects.transitions.fast,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = theme.navbar.links.hoverColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.navbar.links.color;
            }}
          >
            Home
          </Link>
          <Link
            href={`${basePath}/shop`}
            style={{
              textDecoration: "none",
              color: theme.navbar.links.color,
              fontSize: theme.navbar.links.fontSize,
              fontWeight: theme.navbar.links.fontWeight,
              transition: theme.visuals.effects.transitions.fast,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = theme.navbar.links.hoverColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.navbar.links.color;
            }}
          >
            Shop
          </Link>
          <Link
            href={`${basePath}/categories`}
            style={{
              textDecoration: "none",
              color: theme.navbar.links.color,
              fontSize: theme.navbar.links.fontSize,
              fontWeight: theme.navbar.links.fontWeight,
              transition: theme.visuals.effects.transitions.fast,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = theme.navbar.links.hoverColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.navbar.links.color;
            }}
          >
            Categories
          </Link>
          <Link
            href={`${basePath}/about`}
            style={{
              textDecoration: "none",
              color: theme.navbar.links.color,
              fontSize: theme.navbar.links.fontSize,
              fontWeight: theme.navbar.links.fontWeight,
              transition: theme.visuals.effects.transitions.fast,
              fontFamily: theme.visuals.typography.fonts.body,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = theme.navbar.links.hoverColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.navbar.links.color;
            }}
          >
            About
          </Link>
        </div>

        {/* Right Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
          className="nav-actions"
        >
          {/* Search */}
          {theme.navbar.search.enabled && (
            <div style={{ position: "relative" }}>
              {isSearchOpen ? (
                <form
                  onSubmit={handleSearch}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: theme.navbar.search.background,
                    border: `2px solid ${theme.navbar.search.focusBorderColor}`,
                    borderRadius: theme.visuals.effects.radius.medium,
                    padding: "0.5rem 1rem",
                    animation: "slideIn 0.3s ease",
                  }}
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={theme.navbar.search.placeholder}
                    autoFocus
                    style={{
                      border: "none",
                      background: "transparent",
                      outline: "none",
                      width: "200px",
                      fontSize: theme.visuals.typography.sizes.small,
                      color: theme.visuals.colors.text.primary,
                      fontFamily: theme.visuals.typography.fonts.body,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    style={{
                      background: "none",
                      border: "none",
                      color: theme.visuals.colors.text.secondary,
                      cursor: "pointer",
                      padding: "0.25rem",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    ✕
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  style={{
                    background: "none",
                    border: "none",
                    color: theme.navbar.links.color,
                    cursor: "pointer",
                    padding: "0.5rem",
                    borderRadius: theme.visuals.effects.radius.small,
                    transition: theme.visuals.effects.transitions.fast,
                    display: "flex",
                    alignItems: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      theme.navbar.cart.hoverBackground;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
              )}
            </div>
          )}

          {/* Cart */}
          <Link
            href={`${basePath}/cart`}
            style={{
              position: "relative",
              textDecoration: "none",
              color: theme.navbar.links.color,
              padding: "0.5rem",
              borderRadius: theme.visuals.effects.radius.small,
              transition: theme.visuals.effects.transitions.fast,
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                theme.navbar.cart.hoverBackground;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <svg
              width={theme.navbar.cart.iconSize}
              height={theme.navbar.cart.iconSize}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L6 5H3m4 8v6a2 2 0 002 2h8a2 2 0 002-2v-6" />
            </svg>
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: theme.navbar.cart.badgeBackground,
                  color: theme.navbar.cart.badgeColor,
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: theme.visuals.typography.sizes.small,
                  fontWeight: theme.visuals.typography.weights.bold,
                  boxShadow: theme.visuals.effects.shadows.small,
                }}
              >
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: theme.navbar.links.color,
            cursor: "pointer",
            padding: "0.5rem",
            borderRadius: theme.visuals.effects.radius.small,
          }}
          className="mobile-menu-btn"
        >
          {isMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: theme.navbar.mobile.menuBackground,
              borderTop: `1px solid ${theme.visuals.colors.background.alt}`,
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              boxShadow: theme.visuals.effects.shadows.large,
            }}
            className="mobile-menu"
          >
            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              style={{
                display: "flex",
                alignItems: "center",
                background: theme.navbar.search.background,
                border: `2px solid ${theme.navbar.search.borderColor}`,
                borderRadius: theme.visuals.effects.radius.medium,
                padding: "0.75rem 1rem",
                marginBottom: "1rem",
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={theme.navbar.search.placeholder}
                style={{
                  border: "none",
                  background: "transparent",
                  outline: "none",
                  flex: 1,
                  fontSize: theme.visuals.typography.sizes.body,
                  color: theme.visuals.colors.text.primary,
                  fontFamily: theme.visuals.typography.fonts.body,
                }}
              />
              <button
                type="submit"
                style={{
                  background: "none",
                  border: "none",
                  color: theme.visuals.colors.brand.primary,
                  cursor: "pointer",
                  padding: "0.25rem",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </form>

            <Link
              href={basePath}
              onClick={() => setIsMenuOpen(false)}
              style={{
                padding: "0.75rem 1rem",
                textDecoration: "none",
                color: theme.navbar.links.color,
                fontSize: theme.navbar.links.fontSize,
                fontWeight: theme.navbar.links.fontWeight,
                borderRadius: theme.visuals.effects.radius.small,
                transition: theme.visuals.effects.transitions.fast,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.visuals.colors.background.alt;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              🏠 Home
            </Link>
            <Link
              href={`${basePath}/shop`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                padding: "0.75rem 1rem",
                textDecoration: "none",
                color: theme.navbar.links.color,
                fontSize: theme.navbar.links.fontSize,
                fontWeight: theme.navbar.links.fontWeight,
                borderRadius: theme.visuals.effects.radius.small,
                transition: theme.visuals.effects.transitions.fast,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.visuals.colors.background.alt;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              🛍️ Shop
            </Link>
            <Link
              href={`${basePath}/categories`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                padding: "0.75rem 1rem",
                textDecoration: "none",
                color: theme.navbar.links.color,
                fontSize: theme.navbar.links.fontSize,
                fontWeight: theme.navbar.links.fontWeight,
                borderRadius: theme.visuals.effects.radius.small,
                transition: theme.visuals.effects.transitions.fast,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.visuals.colors.background.alt;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              📂 Categories
            </Link>
            <Link
              href={`${basePath}/about`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                padding: "0.75rem 1rem",
                textDecoration: "none",
                color: theme.navbar.links.color,
                fontSize: theme.navbar.links.fontSize,
                fontWeight: theme.navbar.links.fontWeight,
                borderRadius: theme.visuals.effects.radius.small,
                transition: theme.visuals.effects.transitions.fast,
                fontFamily: theme.visuals.typography.fonts.body,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.visuals.colors.background.alt;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              ℹ️ About
            </Link>
            <Link
              href={`${basePath}/cart`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                padding: "0.75rem 1rem",
                textDecoration: "none",
                color: theme.visuals.colors.text.inverse,
                fontSize: theme.navbar.links.fontSize,
                fontWeight: theme.visuals.typography.weights.semibold,
                borderRadius: theme.visuals.effects.radius.small,
                background: theme.navbar.cart.badgeBackground,
                marginTop: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: theme.visuals.typography.fonts.body,
              }}
            >
              <span>🛒 Cart</span>
              {totalItems > 0 && <span>({totalItems})</span>}
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: ${theme.navbar.mobile.breakpoint}) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }

        @media (min-width: ${theme.navbar.mobile.breakpoint}) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}