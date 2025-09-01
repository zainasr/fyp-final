'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import ProductCard from '../ProductCard';
import ProductCardSkeleton from '../ProductCardSkeleton';
import Button from '../Button';

export default function ShopPageComponent() {
  const { theme } = usePreviewTheme();
  const params = useParams();
  const storeName = params.storename as string;

  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;
      
      try {
        setLoading(true);
        
        // Fetch categories
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        // Fetch all products
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products`);
        const productsData = await productsResponse.json();
        
        if (categoriesData.success) {
          const categoryNames = categoriesData.categories.map((cat: any) => cat.name);
          setCategories(['All', ...categoryNames]);
        }
        
        if (productsData.success) {
          setAllProducts(productsData.products);
          setFilteredProducts(productsData.products);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [storeName]);
  
  // Helper functions
  const searchProducts = (query: string) => {
    return allProducts.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category_name?.toLowerCase().includes(query.toLowerCase())
    );
  };
  
  const getProductsByCategory = (category: string) => {
    return allProducts.filter(product => product.category_name === category);
  };
  
  // Filter and sort products
  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    let filtered = category === 'All' ? allProducts : getProductsByCategory(category);
    
    if (searchQuery) {
      filtered = searchProducts(searchQuery).filter((product: any) => 
        category === 'All' || product.category === category || product.category_name === category
      );
    }
    
    setFilteredProducts(sortProducts(filtered, sortBy));
  };
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    let filtered = query ? searchProducts(query) : allProducts;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory || product.category_name === selectedCategory);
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


  
  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#dc2626'
          }}>
            Error Loading Products
          </h2>
          <p style={{
            color: '#6b7280',
            marginBottom: '2rem',
            fontSize: '1.125rem'
          }}>
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: theme.pageSection.padding,
      backgroundColor: theme.pageSection.backgroundColor,
      background: theme.pageSection.background,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: theme.container.maxWidth,
        margin: theme.container.margin
      }}>
        {/* Page Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: theme.sizing.spacing['3xl']
        }}>
          <h1 style={{
            fontSize: theme.sizing.textSizes['4xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: theme.sizing.spacing.md,
            color: theme.typography.color
          }}>
            Shop All Products
          </h1>
          <p style={{
            fontSize: theme.sizing.textSizes.lg,
            color: theme.categoryCard.descriptionColor,
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: theme.typography.lineHeight
          }}>
            Discover our complete collection of quality products across all categories.
          </p>
        </div>
        
        {/* Filters and Search */}
        <div style={{
          backgroundColor: theme.card.backgroundColor,
          padding: theme.card.padding,
          borderRadius: theme.card.borderRadius,
          boxShadow: theme.card.boxShadow,
          border: theme.card.border,
          marginBottom: theme.sizing.spacing['3xl']
        }}>
          {/* Search Bar */}
          <div style={{
            marginBottom: theme.sizing.spacing.xl
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                ...theme.input,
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
            gap: theme.sizing.spacing.xl,
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            {/* Category Filter */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: theme.sizing.spacing.sm,
              alignItems: 'center'
            }}>
              <span style={{
                fontWeight: theme.sizing.fontWeights.semibold,
                color: theme.typography.color,
                marginRight: theme.sizing.spacing.sm
              }}>
                Categories:
              </span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  style={{
                    padding: theme.button.padding,
                    borderRadius: theme.button.borderRadius,
                    border: selectedCategory === category ? `2px solid ${theme.button.backgroundColor}` : `2px solid ${theme.card.border}`,
                    backgroundColor: selectedCategory === category ? theme.button.backgroundColor : theme.card.backgroundColor,
                    color: selectedCategory === category ? theme.button.color : theme.typography.color,
                    cursor: 'pointer',
                    fontSize: theme.sizing.textSizes.sm,
                    fontWeight: theme.sizing.fontWeights.medium,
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
              gap: theme.sizing.spacing.sm
            }}>
              <span style={{
                fontWeight: theme.sizing.fontWeights.semibold,
                color: theme.typography.color
              }}>
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                aria-label="Sort products by"
                style={{
                  ...theme.input,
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
          marginBottom: theme.sizing.spacing.xl,
          textAlign: 'center'
        }}>
          <p style={{
            color: theme.categoryCard.descriptionColor,
            fontSize: theme.sizing.textSizes.base
          }}>
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>
        
        {/* Products Grid */}
        {loading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme.sizing.spacing.xl,
            marginBottom: theme.sizing.spacing['3xl']
          }}>
            {Array.from({ length: 6 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: theme.sizing.spacing.xl,
            marginBottom: theme.sizing.spacing['3xl']
          }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: theme.card.padding,
            backgroundColor: theme.card.backgroundColor,
            borderRadius: theme.card.borderRadius,
            boxShadow: theme.card.boxShadow,
            border: theme.card.border
          }}>
            <div style={{
              fontSize: theme.sizing.textSizes['3xl'],
              marginBottom: theme.sizing.spacing.md
            }}>
              🔍
            </div>
            <h3 style={{
              fontSize: theme.sizing.textSizes.xl,
              fontWeight: theme.sizing.fontWeights.semibold,
              marginBottom: theme.sizing.spacing.md,
              color: theme.typography.color
            }}>
              No products found
            </h3>
            <p style={{
              color: theme.categoryCard.descriptionColor,
              marginBottom: theme.sizing.spacing.xl
            }}>
              Try adjusting your search or filter criteria.
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setFilteredProducts(allProducts);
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
          marginTop: theme.sizing.spacing['3xl']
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