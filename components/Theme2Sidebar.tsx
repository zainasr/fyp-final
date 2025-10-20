'use client';

import React, { useState } from 'react';
import { useEditorTheme } from '../context/EditorThemeProvider';

interface Theme2SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  selectedPage?: string;
}

export default function Theme2Sidebar({ isOpen = true, onClose, selectedPage = 'home' }: Theme2SidebarProps) {
  const { theme, updateTheme, resetTheme, saveTheme, isSaving } = useEditorTheme();
  const [activeSection, setActiveSection] = useState('colors');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    colors: true,
    typography: false,
    layout: false,
    effects: false,
    components: false,
    content: false
  });

  const handleSave = async () => {
    try {
      await saveTheme();
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }
  };

  const handleNestedChange = (path: string[], value: string | number) => {
    const updateObject = (obj: any, pathArray: string[], val: any): any => {
      if (pathArray.length === 1) {
        return { ...obj, [pathArray[0]]: val };
      }
      const [first, ...rest] = pathArray;
      return {
        ...obj,
        [first]: updateObject(obj[first] || {}, rest, val)
      };
    };

    updateTheme(updateObject(theme, path, value));
  };

  const getNestedValue = (obj: any, path: string[]): any => {
    return path.reduce((current, key) => current?.[key], obj);
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const renderColorInput = (label: string, path: string[]) => {
    const value = getNestedValue(theme, path) || '#000000';
    return (
      <div style={{ marginBottom: '1rem' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="color"
            value={value}
            onChange={(e) => handleNestedChange(path, e.target.value)}
            style={{
              width: '50px',
              height: '36px',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => handleNestedChange(path, e.target.value)}
            style={{
              flex: 1,
              padding: '0.5rem',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              fontSize: '0.875rem',
              fontFamily: 'monospace'
            }}
          />
        </div>
      </div>
    );
  };

  const renderTextInput = (label: string, path: string[], placeholder?: string) => {
    const value = getNestedValue(theme, path) || '';
    return (
      <div style={{ marginBottom: '1rem' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => handleNestedChange(path, e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            fontSize: '0.875rem'
          }}
        />
      </div>
    );
  };

  const renderNumberInput = (label: string, path: string[], unit?: string) => {
    const value = getNestedValue(theme, path) || '';
    return (
      <div style={{ marginBottom: '1rem' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="text"
            value={value}
            onChange={(e) => handleNestedChange(path, e.target.value)}
            style={{
              flex: 1,
              padding: '0.5rem',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              fontSize: '0.875rem'
            }}
          />
          {unit && <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{unit}</span>}
        </div>
      </div>
    );
  };

  const renderSection = (title: string, icon: string, sectionId: string, content: React.ReactNode) => {
    const isExpanded = expandedSections[sectionId];
    return (
      <div style={{
        marginBottom: '1rem',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#ffffff'
      }}>
        <button
          onClick={() => toggleSection(sectionId)}
          style={{
            width: '100%',
            padding: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: isExpanded ? '#f9fafb' : '#ffffff',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.25rem' }}>{icon}</span>
            <span style={{ fontSize: '0.9375rem', fontWeight: '600', color: '#111827' }}>{title}</span>
          </div>
          <span style={{ 
            fontSize: '1rem',
            color: '#6b7280',
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s'
          }}>
            ▼
          </span>
        </button>
        {isExpanded && (
          <div style={{ padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
            {content}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f9fafb'
    }}>
      {/* Header */}
      <div style={{
        padding: '1rem',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: '#ffffff'
      }}>
        <h2 style={{
          fontSize: '1.125rem',
          fontWeight: '700',
          color: '#111827',
          marginBottom: '0.5rem'
        }}>
          Theme 2 (Luxury) Editor
        </h2>
        <p style={{
          fontSize: '0.875rem',
          color: '#6b7280'
        }}>
          Customize your luxury theme
        </p>
      </div>

      {/* Scrollable Content */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '1rem'
      }}>
        {/* Colors Section */}
        {renderSection('Colors', '🎨', 'colors', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Brand Colors</h4>
            {renderColorInput('Primary Color', ['visuals', 'colors', 'brand', 'primary'])}
            {renderColorInput('Secondary Color', ['visuals', 'colors', 'brand', 'secondary'])}
            {renderColorInput('Accent Color', ['visuals', 'colors', 'brand', 'accent'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Text Colors</h4>
            {renderColorInput('Primary Text', ['visuals', 'colors', 'text', 'primary'])}
            {renderColorInput('Secondary Text', ['visuals', 'colors', 'text', 'secondary'])}
            {renderColorInput('Inverse Text', ['visuals', 'colors', 'text', 'inverse'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Background Colors</h4>
            {renderColorInput('Main Background', ['visuals', 'colors', 'background', 'main'])}
            {renderColorInput('Alt Background', ['visuals', 'colors', 'background', 'alt'])}
            {renderColorInput('Dark Background', ['visuals', 'colors', 'background', 'dark'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>State Colors</h4>
            {renderColorInput('Success', ['visuals', 'colors', 'state', 'success'])}
            {renderColorInput('Error', ['visuals', 'colors', 'state', 'error'])}
            {renderColorInput('Warning', ['visuals', 'colors', 'state', 'warning'])}
          </>
        ))}

        {/* Typography Section */}
        {renderSection('Typography', '✍️', 'typography', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Fonts</h4>
            {renderTextInput('Heading Font', ['visuals', 'typography', 'fonts', 'heading'], 'e.g., Cormorant Garamond, serif')}
            {renderTextInput('Body Font', ['visuals', 'typography', 'fonts', 'body'], 'e.g., Montserrat, sans-serif')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Font Sizes</h4>
            {renderTextInput('Title Size', ['visuals', 'typography', 'sizes', 'title'], 'e.g., clamp(2.5rem, 5vw, 4rem)')}
            {renderTextInput('Subtitle Size', ['visuals', 'typography', 'sizes', 'subtitle'], 'e.g., clamp(1.5rem, 3vw, 2rem)')}
            {renderTextInput('Heading Size', ['visuals', 'typography', 'sizes', 'heading'], 'e.g., clamp(1.25rem, 2vw, 1.5rem)')}
            {renderTextInput('Body Size', ['visuals', 'typography', 'sizes', 'body'], 'e.g., 1rem')}
            {renderTextInput('Small Size', ['visuals', 'typography', 'sizes', 'small'], 'e.g., 0.875rem')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Font Weights</h4>
            {renderNumberInput('Normal Weight', ['visuals', 'typography', 'weights', 'normal'])}
            {renderNumberInput('Bold Weight', ['visuals', 'typography', 'weights', 'bold'])}
          </>
        ))}

        {/* Effects Section */}
        {renderSection('Effects', '✨', 'effects', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Shadows</h4>
            {renderTextInput('Small Shadow', ['visuals', 'effects', 'shadows', 'small'], 'e.g., 0 2px 4px rgba(0,0,0,0.1)')}
            {renderTextInput('Medium Shadow', ['visuals', 'effects', 'shadows', 'medium'], 'e.g., 0 4px 12px rgba(0,0,0,0.1)')}
            {renderTextInput('Large Shadow', ['visuals', 'effects', 'shadows', 'large'], 'e.g., 0 8px 24px rgba(0,0,0,0.1)')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Border Radius</h4>
            {renderTextInput('Small Radius', ['visuals', 'effects', 'radius', 'small'], 'e.g., 4px')}
            {renderTextInput('Medium Radius', ['visuals', 'effects', 'radius', 'medium'], 'e.g., 8px')}
            {renderTextInput('Large Radius', ['visuals', 'effects', 'radius', 'large'], 'e.g., 16px')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Transitions</h4>
            {renderTextInput('Fast Transition', ['visuals', 'effects', 'transitions', 'fast'], 'e.g., all 0.2s ease')}
            {renderTextInput('Normal Transition', ['visuals', 'effects', 'transitions', 'normal'], 'e.g., all 0.3s ease')}
          </>
        ))}

        {/* Layout Section */}
        {renderSection('Layout', '📐', 'layout', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Container</h4>
            {renderTextInput('Container Width', ['layout', 'container', 'width'], 'e.g., 100%')}
            {renderTextInput('Container Padding', ['layout', 'container', 'padding'], 'e.g., 0 2rem')}
            {renderTextInput('Max Width', ['layout', 'container', 'maxWidth'], 'e.g., 1440px')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Grid</h4>
            {renderTextInput('Grid Gap', ['layout', 'grid', 'gap'], 'e.g., 2rem')}
            {renderTextInput('Grid Columns', ['layout', 'grid', 'columns'], 'e.g., repeat(12, 1fr)')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Section Padding</h4>
            {renderTextInput('Top Padding', ['layout', 'section', 'padding', 'top'], 'e.g., 6rem')}
            {renderTextInput('Bottom Padding', ['layout', 'section', 'padding', 'bottom'], 'e.g., 6rem')}
            {renderTextInput('Horizontal Padding', ['layout', 'section', 'padding', 'horizontal'], 'e.g., 2rem')}
          </>
        ))}

        {/* Components Section */}
        {renderSection('Components', '🧩', 'components', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Button Variants</h4>
            {renderColorInput('Primary Button BG', ['components', 'button', 'variants', 'primary', 'background'])}
            {renderColorInput('Primary Button Text', ['components', 'button', 'variants', 'primary', 'color'])}
            {renderColorInput('Primary Button Hover', ['components', 'button', 'variants', 'primary', 'hover'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Card</h4>
            {renderTextInput('Card Padding', ['components', 'card', 'padding'], 'e.g., 2rem')}
            {renderColorInput('Card Background', ['components', 'card', 'background'])}
            {renderTextInput('Card Shadow', ['components', 'card', 'shadow'], 'e.g., 0 4px 12px rgba(0,0,0,0.1)')}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Navbar</h4>
            {renderTextInput('Navbar Height', ['components', 'navbar', 'height'], 'e.g., 5rem')}
            {renderColorInput('Navbar Background', ['components', 'navbar', 'background'])}
            {renderColorInput('Navbar Link Color', ['components', 'navbar', 'links', 'color'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Footer</h4>
            {renderColorInput('Footer Background', ['components', 'footer', 'background'])}
            {renderTextInput('Footer Padding', ['components', 'footer', 'padding'], 'e.g., 6rem 2rem')}
          </>
        ))}

        {/* Content Section */}
        {renderSection('Content', '📝', 'content', (
          <>
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>Home Page</h4>
            {renderTextInput('Hero Title', ['content', 'home', 'heroTitle'], 'e.g., Luxury Redefined')}
            {renderTextInput('Hero Description', ['content', 'home', 'heroDescription'])}
            {renderTextInput('Brand Story Title', ['content', 'home', 'brandStoryTitle'], 'e.g., Our Story')}
            {renderTextInput('Brand Story Text', ['content', 'home', 'brandStoryText'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Stats</h4>
            {renderTextInput('Customers Count', ['content', 'home', 'statsCustomers'], 'e.g., 10,000+')}
            {renderTextInput('Customers Label', ['content', 'home', 'statsCustomersLabel'])}
            {renderTextInput('Products Count', ['content', 'home', 'statsProducts'], 'e.g., 500+')}
            {renderTextInput('Products Label', ['content', 'home', 'statsProductsLabel'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>About Page</h4>
            {renderTextInput('About Hero Title', ['content', 'about', 'heroTitle'])}
            {renderTextInput('About Hero Subtitle', ['content', 'about', 'heroSubtitle'])}
            {renderTextInput('Mission Title', ['content', 'about', 'missionTitle'])}
            {renderTextInput('Mission Text', ['content', 'about', 'missionText'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Shop Page</h4>
            {renderTextInput('Shop Hero Title', ['content', 'shop', 'heroTitle'])}
            {renderTextInput('Shop Hero Subtitle', ['content', 'shop', 'heroSubtitle'])}
            {renderTextInput('Featured Title', ['content', 'shop', 'featuredTitle'])}
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem', color: '#111827' }}>Cart Page</h4>
            {renderTextInput('Empty Cart Title', ['content', 'cart', 'emptyTitle'])}
            {renderTextInput('Empty Cart Description', ['content', 'cart', 'emptyDescription'])}
          </>
        ))}
      </div>

      {/* Footer Actions */}
      <div style={{
        padding: '1rem',
        borderTop: '1px solid #e5e7eb',
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: saveStatus === 'success' ? '#10b981' : saveStatus === 'error' ? '#ef4444' : '#3b82f6',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.9375rem',
            fontWeight: '600',
            cursor: isSaving ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          {isSaving ? (
            <>
              <span style={{ animation: 'spin 1s linear infinite' }}>⏳</span>
              Saving...
            </>
          ) : saveStatus === 'success' ? (
            <>✓ Saved!</>
          ) : saveStatus === 'error' ? (
            <>✗ Error</>
          ) : (
            <>💾 Save Theme</>
          )}
        </button>
        
        <button
          onClick={resetTheme}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#f3f4f6',
            color: '#374151',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.9375rem',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
        >
          🔄 Reset to Default
        </button>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

