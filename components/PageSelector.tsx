'use client';

import React from 'react';
import Button from './Button';

interface PageSelectorProps {
  selectedPage: string;
  onPageChange: (page: string) => void;
  onPreview: () => void;
  storeName: string;
}

export default function PageSelector({ selectedPage, onPageChange, onPreview, storeName }: PageSelectorProps) {
  const pages = [
    { id: 'home', label: 'Home', path: '' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'shop', label: 'Shop', path: '/shop' },
    { id: 'cart', label: 'Cart', path: '/cart' },
    { id: 'categories', label: 'Categories', path: '/categories' }
  ];

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 24px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      {/* Page Navigation */}
      <div style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
      }}>
        <span style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#374151',
          marginRight: '8px'
        }}>
          Page:
        </span>
        
        {pages.map(page => (
          <button
            key={page.id}
            onClick={() => onPageChange(page.id)}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: selectedPage === page.id ? '#3b82f6' : '#f3f4f6',
              color: selectedPage === page.id ? '#ffffff' : '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease',
              outline: 'none'
            }}
            onMouseEnter={(e) => {
              if (selectedPage !== page.id) {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }
            }}
            onMouseLeave={(e) => {
              if (selectedPage !== page.id) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }
            }}
          >
            {page.label}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div style={{
        width: '1px',
        height: '24px',
        backgroundColor: '#d1d5db',
        margin: '0 8px'
      }} />

      {/* Preview Button */}
      <Button
        onClick={onPreview}
        styles={{
          backgroundColor: '#10b981',
          color: '#ffffff',
          padding: '8px 16px',
          borderRadius: '6px',
          border: 'none',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
      >
        Preview
      </Button>

      {/* Current Page Info */}
      <div style={{
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{
          fontSize: '12px',
          color: '#6b7280'
        }}>
          Editing:
        </span>
        <span style={{
          fontSize: '12px',
          fontWeight: '600',
          color: '#374151',
          backgroundColor: '#f3f4f6',
          padding: '4px 8px',
          borderRadius: '4px'
        }}>
          {storeName}/{pages.find(p => p.id === selectedPage)?.path || ''}
        </span>
      </div>
    </div>
  );
}