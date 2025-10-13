// theme2/pages/ShopPage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { theme2Config } from '../config/theme2Config';
import Button from '@/components/Button';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';

export default function ShopPage() {
  const { theme, loading, error } = usePreviewTheme();
  const params = useParams();
  const searchParams = useSearchParams();
  const storeName = params.storename as string;
  const categoryParam = searchParams.get('category');

  // States
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;
      
      try {
        setDataLoading(true);
        
        // Fetch categories
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        // Fetch products
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products`);
        const productsData = await productsResponse.json();
        
        if (categoriesData.success) {
          const categoryNames = categoriesData.categories.map((cat: any) => cat.name);
          setCategories(['All', ...categoryNames]);
        }
        
        if (productsData.success) {
          setProducts(productsData.products);
          setFilteredProducts(productsData.products);
        }
        
        setDataLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch data');
        setDataLoading(false);
      }
    };
    
    fetchData();
  }, [storeName]);

  // Filter and sort functions
  const searchProducts = (query: string) => {
    return products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description?.toLowerCase().includes(query.toLowerCase()) ||
      product.category_name?.toLowerCase().includes(query.toLowerCase())
    );
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    let filtered = query ? searchProducts(query) : products;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => 
        product.category_name === selectedCategory
      );
    }
    
    setFilteredProducts(sortProducts(filtered, sortBy));
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    let filtered = category === 'All' ? products : products.filter(
      product => product.category_name === category
    );
    
    if (searchQuery) {
      filtered = searchProducts(searchQuery).filter(product => 
        category === 'All' || product.category_name === category
      );
    }
    
    setFilteredProducts(sortProducts(filtered, sortBy));
  };

  const handleSort = (sortOption: string) => {
    setSortBy(sortOption);
    setFilteredProducts(sortProducts(filteredProducts, sortOption));
  };

  const sortProducts = (productsToSort: any[], sortOption: string) => {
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

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          color: theme2Config.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme2Config.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme2Config.visuals.colors.brand.primary}`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading products...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Error state
  if (error || dataError) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme2Config.components.card.padding,
          backgroundColor: theme2Config.visuals.colors.background.main,
          borderRadius: theme2Config.visuals.effects.radius.large,
          boxShadow: theme2Config.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme2Config.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme2Config.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme2Config.visuals.colors.text.secondary,
            marginBottom: '1.5rem'
          }}>{error || dataError}</p>
          <Link href={`/${storeName}/preview`}>
            <Button variant="primary" size="large">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme2Config.visuals.colors.background.main,
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      <section style={{
        background: theme2Config.visuals.colors.background.dark,
        color: theme2Config.visuals.colors.text.inverse,
        padding: theme2Config.layout.section.padding.top,
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          <h1 style={{
            fontSize: theme2Config.visuals.typography.sizes.title,
            marginBottom: '1rem'
          }}>
            {theme2Config.content.shop.heroTitle}
          </h1>
          <p style={{
            fontSize: theme2Config.visuals.typography.sizes.subtitle,
            opacity: 0.9
          }}>
            {theme2Config.content.shop.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section style={{
        padding: theme2Config.layout.section.padding.horizontal,
        backgroundColor: theme2Config.visuals.colors.background.main,
        borderBottom: `1px solid ${theme2Config.visuals.colors.text.secondary}`,
        position: theme2Config.pages.shop.filters.position === 'top' ? 'sticky' : 'relative',
        top: 0,
        zIndex: 10
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              width: '100%',
              height: theme2Config.components.input.height,
              padding: theme2Config.components.input.padding,
              border: theme2Config.components.input.border,
              borderRadius: theme2Config.visuals.effects.radius.medium,
              marginBottom: '1rem'
            }}
          />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            {/* Category Filters */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  style={{
                    padding: theme2Config.components.button.sizes.medium.padding,
                    fontSize: theme2Config.components.button.sizes.medium.fontSize,
                    background: selectedCategory === category 
                      ? theme2Config.components.button.variants.primary.background
                      : theme2Config.components.button.variants.secondary.background,
                    color: selectedCategory === category 
                      ? theme2Config.components.button.variants.primary.color
                      : theme2Config.components.button.variants.secondary.color,
                    border: theme2Config.components.button.variants.secondary.border,
                    borderRadius: theme2Config.visuals.effects.radius.medium,
                    cursor: 'pointer'
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              style={{
                height: theme2Config.components.input.height,
                padding: theme2Config.components.input.padding,
                border: theme2Config.components.input.border,
                borderRadius: theme2Config.visuals.effects.radius.medium
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section style={{
        padding: theme2Config.layout.section.padding.top,
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          {/* Results Count */}
          <p style={{
            color: theme2Config.visuals.colors.text.secondary,
            marginBottom: '2rem'
          }}>
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>

          {dataLoading ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${theme2Config.pages.shop.products.grid.columns}, 1fr)`,
              gap: theme2Config.pages.shop.products.grid.gap
            }}>
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${theme2Config.pages.shop.products.grid.columns}, 1fr)`,
              gap: theme2Config.pages.shop.products.grid.gap
            }}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: theme2Config.components.card.padding,
              backgroundColor: theme2Config.visuals.colors.background.alt,
              borderRadius: theme2Config.visuals.effects.radius.large
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{
                fontSize: theme2Config.visuals.typography.sizes.heading,
                marginBottom: '1rem'
              }}>No products found</h3>
              <p style={{
                color: theme2Config.visuals.colors.text.secondary,
                marginBottom: '2rem'
              }}>Try adjusting your filters or search terms</p>
              <Button
                variant="primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setFilteredProducts(products);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Back to Top Button */}
      <div style={{
        textAlign: 'center',
        padding: theme2Config.layout.section.padding.bottom
      }}>
        <Button
          variant="outline"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to Top
        </Button>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .filters {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}