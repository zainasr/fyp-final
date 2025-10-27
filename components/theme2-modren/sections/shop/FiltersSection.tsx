// theme2-modern/sections/shop/FiltersSection.tsx
import React from 'react';
import { Theme2 } from '../../types/styles';

interface FiltersSectionProps {
  theme: Theme2;
  categories: any[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  dataLoading: boolean;
}

export default function FiltersSection({
  theme,
  categories,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  searchQuery,
  setSearchQuery,
  dataLoading
}: FiltersSectionProps) {
  const config = theme.pages.shop.filters;

  return (
    <div style={{
      position: config.sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 100,
      background: config.background,
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
      padding: config.padding
    }}>
      <div style={{
        maxWidth: theme.layout.container.maxWidth,
        margin: '0 auto',
        padding: theme.layout.container.padding
      }}>
        {/* Search and Sort Row */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1rem, 2vw, 1.5rem)',
          marginBottom: 'clamp(1rem, 2vw, 1.5rem)'
        }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(0.75rem, 1.5vw, 1rem)',
            alignItems: 'center'
          }}>
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={dataLoading}
              style={{
                flex: '1 1 clamp(200px, 40vw, 400px)',
                height: theme.components.input.height,
                padding: theme.components.input.padding,
                border: theme.components.input.border,
                borderRadius: theme.components.input.borderRadius,
                fontSize: theme.visuals.typography.sizes.body,
                fontFamily: theme.visuals.typography.fonts.body,
                outline: 'none',
                transition: theme.visuals.effects.transitions.normal,
                backgroundColor: dataLoading ? theme.visuals.colors.background.alt : theme.visuals.colors.background.main
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = theme.components.input.focus.borderColor;
                e.currentTarget.style.boxShadow = theme.components.input.focus.shadow;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E5E5E5';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              disabled={dataLoading}
              style={{
                flex: '0 0 clamp(150px, 25vw, 200px)',
                height: theme.components.input.height,
                padding: theme.components.input.padding,
                border: theme.components.input.border,
                borderRadius: theme.components.input.borderRadius,
                fontSize: theme.visuals.typography.sizes.body,
                fontFamily: theme.visuals.typography.fonts.body,
                outline: 'none',
                cursor: dataLoading ? 'not-allowed' : 'pointer',
                backgroundColor: dataLoading ? theme.visuals.colors.background.alt : theme.visuals.colors.background.main,
                transition: theme.visuals.effects.transitions.normal
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = theme.components.input.focus.borderColor;
                e.currentTarget.style.boxShadow = theme.components.input.focus.shadow;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E5E5E5';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="name-az">Name: A-Z</option>
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'clamp(0.5rem, 1vw, 0.75rem)'
        }}>
          {/* All Categories Button */}
          <button
            onClick={() => setSelectedCategory('All')}
            disabled={dataLoading}
            style={{
              padding: 'clamp(0.5rem, 1vw, 0.625rem) clamp(1rem, 2vw, 1.5rem)',
              fontSize: theme.visuals.typography.sizes.body,
              fontFamily: theme.visuals.typography.fonts.body,
              fontWeight: theme.visuals.typography.weights.medium,
              border: `2px solid ${selectedCategory === 'All' ? theme.visuals.colors.brand.secondary : '#E5E5E5'}`,
              borderRadius: theme.visuals.effects.radius.small,
              background: selectedCategory === 'All' ? theme.visuals.colors.brand.secondary : theme.visuals.colors.background.main,
              color: selectedCategory === 'All' ? theme.visuals.colors.text.inverse : theme.visuals.colors.text.primary,
              cursor: dataLoading ? 'not-allowed' : 'pointer',
              transition: theme.visuals.effects.transitions.fast,
              opacity: dataLoading ? 0.6 : 1
            }}
            onMouseEnter={(e) => {
              if (!dataLoading && selectedCategory !== 'All') {
                e.currentTarget.style.borderColor = theme.visuals.colors.brand.secondary;
                e.currentTarget.style.background = `${theme.visuals.colors.brand.secondary}10`;
              }
            }}
            onMouseLeave={(e) => {
              if (selectedCategory !== 'All') {
                e.currentTarget.style.borderColor = '#E5E5E5';
                e.currentTarget.style.background = theme.visuals.colors.background.main;
              }
            }}
          >
            All Products
          </button>

          {/* Category Buttons */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              disabled={dataLoading}
              style={{
                padding: 'clamp(0.5rem, 1vw, 0.625rem) clamp(1rem, 2vw, 1.5rem)',
                fontSize: theme.visuals.typography.sizes.body,
                fontFamily: theme.visuals.typography.fonts.body,
                fontWeight: theme.visuals.typography.weights.medium,
                border: `2px solid ${selectedCategory === category.name ? theme.visuals.colors.brand.secondary : '#E5E5E5'}`,
                borderRadius: theme.visuals.effects.radius.small,
                background: selectedCategory === category.name ? theme.visuals.colors.brand.secondary : theme.visuals.colors.background.main,
                color: selectedCategory === category.name ? theme.visuals.colors.text.inverse : theme.visuals.colors.text.primary,
                cursor: dataLoading ? 'not-allowed' : 'pointer',
                transition: theme.visuals.effects.transitions.fast,
                opacity: dataLoading ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!dataLoading && selectedCategory !== category.name) {
                  e.currentTarget.style.borderColor = theme.visuals.colors.brand.secondary;
                  e.currentTarget.style.background = `${theme.visuals.colors.brand.secondary}10`;
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category.name) {
                  e.currentTarget.style.borderColor = '#E5E5E5';
                  e.currentTarget.style.background = theme.visuals.colors.background.main;
                }
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}