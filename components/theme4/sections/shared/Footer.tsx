'use client';

import React from 'react';
import Link from 'next/link';

interface FooterProps {
  storeName: string;
}

export default function Theme4Footer({ storeName }: FooterProps) {
  return (
    <footer style={{
      backgroundColor: '#1E1B4B',
      color: '#FFFFFF',
      padding: '5rem 1.5rem 3rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2.5rem'
      }}>
        {/* Store Info */}
        <div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            marginBottom: '1rem',
            color: '#FFFFFF'
          }}>
            {storeName}
          </h3>
          <p style={{
            color: '#CBD5E1',
            lineHeight: '1.6',
            marginBottom: '1.5rem'
          }}>
            Your trusted online store for quality products and exceptional service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: 600,
            marginBottom: '1rem',
            color: '#FFFFFF'
          }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Shop', 'About', 'Categories'].map((link) => (
              <li key={link} style={{ marginBottom: '0.5rem' }}>
                <Link href={`/${storeName}/preview/${link.toLowerCase()}`} style={{
                  color: '#CBD5E1',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s ease'
                }}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: 600,
            marginBottom: '1rem',
            color: '#FFFFFF'
          }}>
            Contact Us
          </h4>
          <div style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
            <p style={{ marginBottom: '0.5rem' }}>📧 support@{storeName.toLowerCase()}.com</p>
            <p style={{ marginBottom: '0.5rem' }}>📞 (555) 123-4567</p>
            <p>📍 123 Store Street, City, State 12345</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid #334155',
        marginTop: '3rem',
        paddingTop: '2rem',
        textAlign: 'center',
        color: '#94A3B8',
        fontSize: '0.875rem'
      }}>
        <p>&copy; 2024 {storeName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
