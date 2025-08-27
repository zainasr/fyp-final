'use client';

import React from 'react';
import Link from 'next/link';
import { getCategories, getProductsByCategory } from '../../../data/products';
import { useTheme } from '../../../context/ThemeContext';
import ProductCard from '../../../components/ProductCard';
import Button from '../../../components/Button';
import { categories, getCategoryImage } from '../../../data/categories';

export default function Categories() {
  const { theme, hasCustomTheme } = useTheme();

  if (!hasCustomTheme) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>No Custom Theme Available</h1>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>Please create a custom theme first to view the categories.</p>
          <a href="/create-store" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}>Create Theme</a>
        </div>
      </div>
    );
  }
  const categoryNames = getCategories();
  
  // Get category data from centralized categories file
  const availableCategories = categories.filter(category => 
    categoryNames.includes(category.name)
  );
  
  const getCategoryColor = (index: number) => {
    const colors = [
      '#007bff', '#28a745', '#ffc107', '#dc3545', '#6f42c1', '#fd7e14'
    ];
    return colors[index % colors.length];
  };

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
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h1 style={{
            fontSize: theme.sizing.textSizes['4xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: '1rem',
            color: '#333'
          }}>
            Shop by Categories
          </h1>
          <p style={{
            fontSize: theme.sizing.textSizes.lg,
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Browse our carefully curated product categories to find exactly what you're looking for.
          </p>
        </div>
        
        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {availableCategories.map((category, index) => {
             const categoryProducts = getProductsByCategory(category.name);
             const categoryColor = getCategoryColor(index);
            
            return (
              <div
                key={category.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #f0f0f0',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
                }}
              >
                {/* Category Image */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto 1.5rem',
                  border: `3px solid ${categoryColor}`
                }}>
                  <img 
                    src={getCategoryImage(category.name)}
                    alt={category.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
                
                {/* Category Info */}
                <h3 style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: '0.5rem',
                  color: '#333'
                }}>
                  {category.name}
                </h3>
                
                <p style={{
                  color: '#666',
                  marginBottom: '1.5rem',
                  fontSize: theme.sizing.textSizes.sm
                }}>
                  {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} available
                </p>
                
                {/* Browse Button */}
                <Link href={`/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button
                    variant="primary"
                    size="medium"
                    styles={{
                      ...theme.button,
                      backgroundColor: categoryColor
                    }}
                  >
                    Browse {category.name}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
        
        {/* Featured Products from Each Category */}
        {availableCategories.map((category, categoryIndex) => {
          const categoryProducts = getProductsByCategory(category.name).slice(0, 3);
          
          if (categoryProducts.length === 0) return null;
          
          return (
            <div key={`featured-${category.name}`} style={{
              marginBottom: '4rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <div>
                  <h2 style={{
                    fontSize: theme.sizing.textSizes['2xl'],
                    fontWeight: theme.sizing.fontWeights.bold,
                    color: '#333',
                    marginBottom: '0.5rem'
                  }}>
                    Featured in {category.name}
                  </h2>
                  <p style={{
                    color: '#666',
                    fontSize: theme.sizing.textSizes.base
                  }}>
                    Popular products from this category
                  </p>
                </div>
                
                <Link href={`/shop?category=${encodeURIComponent(category.name)}`}>
                  <Button variant="outline" size="medium">
                    View All
                  </Button>
                </Link>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
              }}>
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          );
        })}
        
        {/* Call to Action */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '3rem 2rem',
          textAlign: 'center',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #f0f0f0'
        }}>
          <h2 style={{
            fontSize: theme.sizing.textSizes['2xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: '1rem',
            color: '#333'
          }}>
            Can't Find What You're Looking For?
          </h2>
          <p style={{
            color: '#666',
            marginBottom: '2rem',
            fontSize: theme.sizing.textSizes.lg,
            maxWidth: '600px',
            margin: '0 auto 2rem'
          }}>
            Browse our complete product catalog or use our search feature to find specific items.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href="/shop">
              <Button variant="primary" size="large">
                Browse All Products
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
    </div>
  );
}

