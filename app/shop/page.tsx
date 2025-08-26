'use client';

import React, { useState } from 'react';
import { products, getCategories, searchProducts, getProductsByCategory } from '../../data/products';
import { defaultTheme } from '../../config/defaultTheme';
import ProductCard from '../../components/ProductCard';
import Button from '../../components/Button';

export default function Shop() {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  
  const categories = ['All', ...getCategories()];
  
  // Filter and sort products
  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    let filtered = category === 'All' ? products : getProductsByCategory(category);
    
    if (searchQuery) {
      filtered = searchProducts(searchQuery).filter(product => 
        category === 'All' || product.category === category
      );
    }
    
    setFilteredProducts(sortProducts(filtered, sortBy));
  };
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    let filtered = query ? searchProducts(query) : products;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(sortProducts(filtered, sortBy));
  };
  
  const handleSort = (sortOption: string) => {
    setSortBy(sortOption);
    setFilteredProducts(sortProducts(filteredProducts, sortOption));
  };
  
  const sortProducts = (productsToSort: typeof products, sortOption: string) => {
    const sorted = [...productsToSort];
    
    switch (sortOption) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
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
          marginBottom: '3rem'
        }}>
          <h1 style={{
            fontSize: defaultTheme.sizing.textSizes['4xl'],
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            marginBottom: '1rem',
            color: '#333'
          }}>
            Shop All Products
          </h1>
          <p style={{
            fontSize: defaultTheme.sizing.textSizes.lg,
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Discover our complete collection of quality products across all categories.
          </p>
        </div>
        
        {/* Filters and Search */}
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          marginBottom: '3rem'
        }}>
          {/* Search Bar */}
          <div style={{
            marginBottom: '2rem'
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                ...defaultTheme.input,
                width: '100%',
                maxWidth: '400px',
                margin: '0 auto',
                display: 'block'
              }}
            />
          </div>
          
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '2rem',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            {/* Category Filter */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              alignItems: 'center'
            }}>
              <span style={{
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                color: '#333',
                marginRight: '0.5rem'
              }}>
                Categories:
              </span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    border: selectedCategory === category ? '2px solid #007bff' : '2px solid #e9ecef',
                    backgroundColor: selectedCategory === category ? '#007bff' : 'white',
                    color: selectedCategory === category ? 'white' : '#333',
                    cursor: 'pointer',
                    fontSize: defaultTheme.sizing.textSizes.sm,
                    fontWeight: defaultTheme.sizing.fontWeights.medium,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* Sort Options */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                color: '#333'
              }}>
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                aria-label="Sort products by"
                style={{
                  ...defaultTheme.input,
                  width: 'auto',
                  minWidth: '150px'
                }}
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Products Count */}
        <div style={{
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <p style={{
            color: '#666',
            fontSize: defaultTheme.sizing.textSizes.base
          }}>
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>
        
        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{
              fontSize: defaultTheme.sizing.textSizes['4xl'],
              marginBottom: '1rem'
            }}>
              🔍
            </div>
            <h3 style={{
              fontSize: defaultTheme.sizing.textSizes.xl,
              fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '1rem',
              color: '#333'
            }}>
              No products found
            </h3>
            <p style={{
              color: '#666',
              marginBottom: '2rem'
            }}>
              Try adjusting your search or filter criteria.
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setFilteredProducts(products);
              }}
              variant="primary"
            >
              Clear Filters
            </Button>
          </div>
        )}
        
        {/* Back to Top */}
        <div style={{
          textAlign: 'center',
          marginTop: '3rem'
        }}>
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            variant="outline"
          >
            Back to Top
          </Button>
        </div>
      </div>
    </div>
  );
}