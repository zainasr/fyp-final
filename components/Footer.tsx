'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FooterStyles } from '../types/styles';
import { defaultTheme } from '../config/defaultTheme';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  styles?: FooterStyles;
  basePath?: string;
  theme?: any;
}

export default function Footer({ styles, basePath = '', theme: passedTheme }: FooterProps) {
  const { theme: contextTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Use passed theme or context theme
  const currentTheme = passedTheme || contextTheme;
  
  // Prioritize passed styles, then default
  const footerStyles = styles || defaultTheme.footer;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: footerStyles.backgroundColor || '#1a202c',
      color: footerStyles.color || '#ffffff',
      padding: `${defaultTheme.sizing.spacing['3xl']} 0 ${defaultTheme.sizing.spacing.xl}`,
      marginTop: defaultTheme.sizing.spacing['3xl']
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: `0 ${defaultTheme.sizing.spacing.md}`
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: defaultTheme.sizing.spacing['2xl'],
          marginBottom: defaultTheme.sizing.spacing['2xl']
        }} className="footer-grid">
          
          {/* Company Info */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: defaultTheme.sizing.spacing.xs,
              marginBottom: defaultTheme.sizing.spacing.lg
            }}>
              <span style={{ fontSize: defaultTheme.sizing.textSizes.navbarIcon }}>🛍️</span>
              <h3 style={{
                fontSize: defaultTheme.sizing.textSizes.navbarLogo,
                fontWeight: defaultTheme.sizing.fontWeights.extrabold,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: 0
              }}>{currentTheme.brand?.logoText || 'ShopHub'}</h3>
            </div>
            <p style={{
              color: '#a0aec0',
              lineHeight: '1.6',
              marginBottom: defaultTheme.sizing.spacing.lg,
              fontSize: defaultTheme.sizing.textSizes.base
            }}>
              {currentTheme.content?.footer?.companyDescription || 'Your trusted online shopping destination with quality products and exceptional service.'}
            </p>
            
            {/* Contact Info */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: defaultTheme.sizing.spacing.sm
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: defaultTheme.sizing.spacing.sm,
                color: '#a0aec0'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{currentTheme.content?.footer?.contactAddress || '123 Main St, City, State 12345'}</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: '#a0aec0'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>{currentTheme.content?.footer?.contactPhone || '+1 (555) 123-4567'}</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: '#a0aec0'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>{currentTheme.content?.footer?.contactEmail || 'contact@shophub.com'}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: defaultTheme.sizing.textSizes.footerTitle,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '1.5rem',
              color: '#ffffff'
            }}>{currentTheme.content?.footer?.quickLinksTitle || 'Quick Links'}</h4>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <Link href={basePath || '/'} style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: defaultTheme.sizing.textSizes.base
              }} className="footer-link">
                🏠 Home
              </Link>
              <Link href={`${basePath}/shop`} style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                🛍️ Shop
              </Link>
              <Link href={`${basePath}/categories`} style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                📂 Categories
              </Link>
              <Link href={`${basePath}/about`} style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                ℹ️ About Us
              </Link>
              <Link href={`${basePath}/cart`} style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                🛒 Shopping Cart
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 style={{
              fontSize: defaultTheme.sizing.textSizes.footerTitle,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '1.5rem',
              color: '#ffffff'
            }}>{currentTheme.content?.footer?.customerServiceTitle || 'Customer Service'}</h4>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                📞 Contact Us
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                📦 Shipping Info
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                🔄 Returns & Exchanges
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                ❓ FAQ
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                fontSize: '1rem'
              }} className="footer-link">
                💬 Live Chat
              </a>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 style={{
              fontSize: defaultTheme.sizing.textSizes.footerTitle,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '1.5rem',
              color: '#ffffff'
            }}>{currentTheme.content?.footer?.newsletterTitle || 'Stay Updated'}</h4>
            <p style={{
              color: '#a0aec0',
              marginBottom: '1.5rem',
              fontSize: defaultTheme.sizing.textSizes.base,
              lineHeight: '1.6'
            }}>
              {currentTheme.content?.footer?.newsletterDescription || 'Subscribe to our newsletter for the latest updates and exclusive offers.'}
            </p>
            
            {isSubscribed ? (
              <div style={{
                background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                padding: '1rem',
                borderRadius: '12px',
                textAlign: 'center',
                color: 'white',
                fontWeight: defaultTheme.sizing.fontWeights.semibold
              }}>
                ✅ Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '2px solid #4a5568',
                    backgroundColor: '#2d3748',
                    color: '#ffffff',
                    fontSize: defaultTheme.sizing.textSizes.base,
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                  }}
                  className="newsletter-input"
                />
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: defaultTheme.sizing.textSizes.base,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  className="newsletter-btn"
                >
                  Subscribe Now
                </button>
              </form>
            )}
            
            {/* Social Media */}
            <div style={{
              marginTop: '2rem'
            }}>
              <h5 style={{
                fontSize: defaultTheme.sizing.textSizes.base,
            fontWeight: defaultTheme.sizing.fontWeights.semibold,
                marginBottom: '1rem',
                color: '#ffffff'
              }}>{currentTheme.content?.footer?.followUsTitle || 'Follow Us'}</h5>
              <div style={{
                display: 'flex',
                gap: '1rem'
              }}>
                <a href="#" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#4267B2',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease'
                }} className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#1DA1F2',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease'
                }} className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#E4405F',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease'
                }} className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#0077B5',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease'
                }} className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div style={{
          borderTop: '1px solid #4a5568',
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }} className="footer-bottom">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <p style={{
              color: '#a0aec0',
              margin: 0,
              fontSize: defaultTheme.sizing.textSizes.sm
            }}>
              © {currentYear} {currentTheme.brand?.logoText || 'ShopHub'}. {currentTheme.content?.footer?.copyrightText || 'All rights reserved.'}
            </p>
            <div style={{
              display: 'flex',
              gap: '2rem',
              flexWrap: 'wrap'
            }}>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                fontSize: defaultTheme.sizing.textSizes.sm,
                transition: 'color 0.3s ease'
              }} className="footer-link">
                Privacy Policy
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                fontSize: defaultTheme.sizing.textSizes.sm,
                transition: 'color 0.3s ease'
              }} className="footer-link">
                Terms of Service
              </a>
              <a href="#" style={{
                color: '#a0aec0',
                textDecoration: 'none',
                fontSize: defaultTheme.sizing.textSizes.sm,
                transition: 'color 0.3s ease'
              }} className="footer-link">
                Cookie Policy
              </a>
            </div>
          </div>
          
          {/* Payment Methods */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid #4a5568'
          }}>
            <span style={{
              color: '#a0aec0',
              fontSize: defaultTheme.sizing.textSizes.sm,
              marginRight: '1rem'
            }}>{currentTheme.content?.footer?.paymentMethodsText || 'We accept:'}</span>
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: defaultTheme.sizing.textSizes.xl }}>💳</span>
          <span style={{ fontSize: defaultTheme.sizing.textSizes.xl }}>💰</span>
          <span style={{ fontSize: defaultTheme.sizing.textSizes.xl }}>🏦</span>
          <span style={{ fontSize: defaultTheme.sizing.textSizes.xl }}>📱</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}