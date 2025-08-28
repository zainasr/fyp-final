'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { NavbarStyles } from '../types/styles';
import { defaultTheme } from '../config/defaultTheme';

interface NavbarProps {
  styles?: NavbarStyles;
  basePath?: string;
  theme?: any;
}

export default function Navbar({ styles, basePath = '', theme: passedTheme }: NavbarProps) {
  const { theme: contextTheme, hasCustomTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const router = useRouter();

  // Use passed theme or context theme
  const currentTheme = passedTheme || contextTheme;
  
  // Prioritize passed styles, then custom theme, then default
  const navbarStyles = styles || (hasCustomTheme && currentTheme.navbar ? {
    backgroundColor: '#a3d4ff',
    padding: '1rem 2rem',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#333333',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  } : defaultTheme.navbar);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setTimeout(() => {
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.focus();
      }, 100);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsSearchOpen(false);
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      backgroundColor: isScrolled ? (navbarStyles.backgroundColor || 'rgba(255, 255, 255, 0.95)') : navbarStyles.backgroundColor,
      padding: navbarStyles.padding,
      height: currentTheme.sizing?.heights?.navbar || defaultTheme.sizing.heights.navbar,
      fontFamily: navbarStyles.fontFamily,
      color: navbarStyles.color,
      boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.1)' : navbarStyles.boxShadow,
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      transition: 'all 0.3s ease',
      borderBottom: isScrolled ? '1px solid rgba(0, 0, 0, 0.1)' : 'none',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        padding: `0 ${defaultTheme.sizing.spacing.containerPadding}`,
        width: '100%',
        height: '100%'
      }}>
        {/* Logo */}
        <Link href={basePath || '/'} style={{
          fontSize: defaultTheme.sizing.textSizes.navbarLogo,
          fontWeight: defaultTheme.sizing.fontWeights.extrabold,
          textDecoration: 'none',
          color: navbarStyles.color,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          gap: defaultTheme.sizing.spacing.xs
        }}>
          <span style={{
            fontSize: defaultTheme.sizing.textSizes.navbarIcon
          }}>🛍️</span>
          {currentTheme.brand?.logoText || 'ShopHub'}
        </Link>

        {/* Desktop Navigation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: defaultTheme.sizing.spacing.xl,
          flex: 1,
          justifyContent: 'center'
        }} className="desktop-nav">
          <Link href={basePath || '/'} style={{
            textDecoration: 'none',
            color: navbarStyles.color,
            fontSize: defaultTheme.sizing.textSizes.navbarLink,
            fontWeight: defaultTheme.sizing.fontWeights.medium,
            transition: 'color 0.3s ease'
          }} className="nav-link">
            Home
          </Link>
          <Link href={`${basePath}/categories`} style={{
            textDecoration: 'none',
            color: navbarStyles.color,
            fontSize: defaultTheme.sizing.textSizes.navbarLink,
            fontWeight: defaultTheme.sizing.fontWeights.medium,
            transition: 'color 0.3s ease'
          }} className="nav-link">
            Categories
          </Link>
          <Link href={`${basePath}/shop`} style={{
            textDecoration: 'none',
            color: navbarStyles.color,
            fontSize: defaultTheme.sizing.textSizes.navbarLink,
            fontWeight: defaultTheme.sizing.fontWeights.medium,
            transition: 'color 0.3s ease'
          }} className="nav-link">
            Shop
          </Link>
          <Link href={`${basePath}/about`} style={{
            textDecoration: 'none',
            color: navbarStyles.color,
            fontSize: defaultTheme.sizing.textSizes.navbarLink,
            fontWeight: defaultTheme.sizing.fontWeights.medium,
            transition: 'color 0.3s ease',
            padding: '0.5rem 1rem',
            borderRadius: '8px'
          }} className="nav-link">
            About
          </Link>
        </div>

        {/* Right Side Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: defaultTheme.sizing.spacing.md
        }} className="nav-actions">
          {/* Search */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            {isSearchOpen ? (
              <form onSubmit={handleSearch} style={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(0, 0, 0, 0.05)',
                borderRadius: '25px',
                padding: '0.5rem 1rem',
                border: '2px solid #667eea',
                animation: 'slideIn 0.3s ease'
              }}>
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    width: '200px',
                    fontSize: defaultTheme.sizing.textSizes.sm,
                    color: navbarStyles.color
                  }}
                />
                <button
                   type="submit"
                   title="Search products"
                   style={{
                     background: 'none',
                     border: 'none',
                     color: '#667eea',
                     cursor: 'pointer',
                     padding: '0.25rem',
                     display: 'flex',
                     alignItems: 'center'
                   }}
                 >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                </button>
              </form>
            ) : (
              <button
                 onClick={toggleSearch}
                 title="Open search"
                 style={{
                   background: 'none',
                   border: 'none',
                   color: navbarStyles.color,
                   cursor: 'pointer',
                   padding: '0.5rem',
                   borderRadius: '8px',
                   transition: 'all 0.3s ease',
                   display: 'flex',
                   alignItems: 'center'
                 }}
                 className="search-btn"
               >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            )}
          </div>

          {/* Cart Icon */}
          <Link href={`${basePath}/cart`} style={{
            position: 'relative',
            textDecoration: 'none',
            color: totalItems > 0 ? 'white' : navbarStyles.color,
            display: 'flex',
            alignItems: 'center',
            padding: '0.5rem',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            background: totalItems > 0 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
          }} className="cart-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L6 5H3m4 8v6a2 2 0 002 2h8a2 2 0 002-2v-6"/>
            </svg>
            {totalItems > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#ff4757',
                color: 'white',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: defaultTheme.sizing.textSizes.xs,
            fontWeight: defaultTheme.sizing.fontWeights.bold,
                boxShadow: '0 2px 8px rgba(255, 71, 87, 0.3)',
                animation: 'pulse 2s infinite'
              }}>
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          title="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: navbarStyles.color,
            cursor: 'pointer',
            padding: '0.75rem',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}
          className="mobile-menu-btn"
        >
          {isMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: navbarStyles.backgroundColor,
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(102, 126, 234, 0.2)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            zIndex: 1000,
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            animation: 'slideDown 0.3s ease'
          }} className="mobile-nav">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(102, 126, 234, 0.1)',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              border: '1px solid rgba(102, 126, 234, 0.2)',
              marginBottom: '1rem'
            }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  flex: 1,
                  fontSize: defaultTheme.sizing.textSizes.buttonText,
                  color: navbarStyles.color
                }}
              />
              <button
                type="submit"
                title="Search products"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#667eea',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            </form>

            <Link href={basePath || '/'} style={{
              textDecoration: 'none',
              color: navbarStyles.color,
              fontWeight: defaultTheme.sizing.fontWeights.medium,
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              display: 'block'
            }} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              🏠 Home
            </Link>
            <Link href={`${basePath}/categories`} style={{
              textDecoration: 'none',
              color: navbarStyles.color,
              fontSize: defaultTheme.sizing.textSizes.navbarLink,
              fontWeight: defaultTheme.sizing.fontWeights.medium,
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              display: 'block'
            }} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              📂 Categories
            </Link>
            <Link href={`${basePath}/shop`} style={{
              textDecoration: 'none',
              color: navbarStyles.color,
              fontSize: defaultTheme.sizing.textSizes.navbarLink,
              fontWeight: defaultTheme.sizing.fontWeights.medium,
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              display: 'block'
            }} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              🛍️ Shop
            </Link>
            <Link href={`${basePath}/about`} style={{
              textDecoration: 'none',
              color: navbarStyles.color,
              fontSize: defaultTheme.sizing.textSizes.navbarLink,
              fontWeight: defaultTheme.sizing.fontWeights.medium,
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              display: 'block'
            }} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              ℹ️ About
            </Link>
            <Link href={`${basePath}/cart`} style={{
            textDecoration: 'none',
            color: totalItems > 0 ? 'white' : navbarStyles.color,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: totalItems > 0 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(102, 126, 234, 0.1)',
            marginTop: '0.5rem'
          }} className="mobile-cart-link" onClick={() => setIsMenuOpen(false)}>
              🛒 Cart {totalItems > 0 && `(${totalItems})`}
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        
        .nav-link:hover {
          opacity: 0.8;
        }
        
        .cart-link:hover {
          background-color: rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </nav>
  );
}