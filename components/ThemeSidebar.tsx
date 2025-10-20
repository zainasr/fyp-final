'use client';

import React, { useState } from 'react';
import { useEditorTheme } from '../context/EditorThemeProvider';
import Button from './Button';
import Input from './Input';

interface ThemeSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  selectedPage?: string;
}

export default function ThemeSidebar({ isOpen = true, onClose, selectedPage = 'home' }: ThemeSidebarProps) {
  const { theme, updateTheme, resetTheme, saveTheme, isSaving } = useEditorTheme();
  const [activeSection, setActiveSection] = useState('brand');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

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

  const sections = [
    { id: 'brand', label: 'Brand', icon: '🏷️' },
    { id: 'content', label: 'Content', icon: '📝' },
    { id: 'sizing', label: 'Sizing', icon: '📏' },
    { id: 'colors', label: 'Colors', icon: '🎨' },
    { id: 'components', label: 'Components', icon: '🧩' },
    { id: 'layout', label: 'Layout', icon: '📐' }
  ];

  const pageInfo = {
    home: {
      title: 'Home Page',
      description: 'Main landing page with hero section and key features',
      icon: '🏠',
      sections: ['Hero Section', 'Features', 'Statistics', 'Call to Action'],
      editableElements: ['Hero Title', 'Hero Subtitle', 'Feature Cards', 'Statistics Numbers']
    },
    about: {
      title: 'About Page', 
      description: 'Company information and team details',
      icon: 'ℹ️',
      sections: ['Company Story', 'Team Members', 'Mission & Vision'],
      editableElements: ['About Title', 'Company Description', 'Team Profiles']
    },
    shop: {
      title: 'Shop Page',
      description: 'Product catalog and shopping interface', 
      icon: '🛍️',
      sections: ['Product Grid', 'Filters', 'Search', 'Pagination'],
      editableElements: ['Page Title', 'Product Cards', 'Filter Options']
    },
    cart: {
      title: 'Cart Page',
      description: 'Shopping cart and checkout process',
      icon: '🛒',
      sections: ['Cart Items', 'Order Summary', 'Checkout Form'],
      editableElements: ['Cart Title', 'Checkout Labels', 'Button Text']
    },
    categories: {
      title: 'Categories Page',
      description: 'Product categories and navigation',
      icon: '📂',
      sections: ['Category Grid', 'Navigation', 'Featured Categories'],
      editableElements: ['Page Title', 'Category Names', 'Category Descriptions']
    }
  };

  const currentPageInfo = pageInfo[selectedPage as keyof typeof pageInfo] || pageInfo.home;

  const renderInput = (label: string, path: string[], type: 'text' | 'color' | 'number' = 'text', placeholder?: string) => {
    const value = getNestedValue(theme, path) || '';
    return (
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: '#374151',
          letterSpacing: '0.025em'
        }}>
          {label}
        </label>
        {type === 'color' ? (
          <div style={{ position: 'relative' }}>
            <input
              type="color"
              value={value}
              onChange={(e) => handleNestedChange(path, e.target.value)}
              style={{ 
                width: '100%', 
                height: '48px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease'
              }}
              aria-label={label}
            />
            <div style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '12px',
              color: '#6b7280',
              fontFamily: 'monospace',
              backgroundColor: '#ffffff',
              padding: '2px 6px',
              borderRadius: '4px',
              border: '1px solid #e5e7eb'
            }}>
              {value}
            </div>
          </div>
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => handleNestedChange(path, e.target.value)}
            placeholder={placeholder}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'inherit',
              transition: 'all 0.2s ease',
              backgroundColor: '#ffffff'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        )}
      </div>
    );
  };

  const renderTextarea = (label: string, path: string[], placeholder?: string) => {
    const value = getNestedValue(theme, path) || '';
    return (
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          fontSize: '14px', 
          fontWeight: '600',
          color: '#374151',
          letterSpacing: '0.025em'
        }}>
          {label}
        </label>
        <textarea
          value={value}
          onChange={(e) => handleNestedChange(path, e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'inherit',
            resize: 'vertical',
            transition: 'all 0.2s ease',
            backgroundColor: '#ffffff',
            lineHeight: '1.5'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3b82f6';
            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e5e7eb';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div style={{
      width: '100%',
      height: '100%',
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Page Info Header */}
      <div style={{
        padding: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#ffffff',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px'
        }}>
          <span style={{ fontSize: '24px' }}>{currentPageInfo.icon}</span>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>{currentPageInfo.title}</h2>
            <p style={{ margin: 0, fontSize: '12px', opacity: 0.9 }}>{currentPageInfo.description}</p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              style={{
                marginLeft: 'auto',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '6px',
                width: '32px',
                height: '32px',
                fontSize: '18px',
                cursor: 'pointer',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>
          )}
        </div>

      </div>

      {/* Section Navigation */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px'
        }}>
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                padding: '12px 8px',
                border: activeSection === section.id ? '2px solid #3b82f6' : '2px solid transparent',
                borderRadius: '8px',
                backgroundColor: activeSection === section.id ? '#3b82f6' : '#ffffff',
                color: activeSection === section.id ? '#ffffff' : '#374151',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s ease',
                boxShadow: activeSection === section.id ? '0 4px 12px rgba(59, 130, 246, 0.3)' : '0 1px 3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={(e) => {
                if (activeSection !== section.id) {
                  e.currentTarget.style.backgroundColor = '#f1f5f9';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== section.id) {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              <span style={{ fontSize: '16px' }}>{section.icon}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div style={{
        flex: 1,
        padding: '24px',
        overflowY: 'auto',
        backgroundColor: '#ffffff'
      }}>
        {activeSection === 'brand' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Brand Settings</h3>
            {renderInput('Logo Text', ['brand', 'logoText'], 'text', 'Enter logo text')}
            {renderInput('Tagline', ['brand', 'tagline'], 'text', 'Enter tagline')}
          </div>
        )}

        {activeSection === 'content' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Content Settings</h3>
            
            {/* Home Content */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Home Page</h4>
              {renderInput('Hero Title', ['content', 'home', 'heroTitle'])}
              {renderInput('Hero Subtitle', ['content', 'home', 'heroSubtitle'])}
              {renderTextarea('Hero Description', ['content', 'home', 'heroDescription'])}
              {renderInput('Featured Products Title', ['content', 'home', 'featuredProductsTitle'])}
              {renderInput('Featured Products Subtitle', ['content', 'home', 'featuredProductsSubtitle'])}
              {renderInput('Categories Title', ['content', 'home', 'categoriesTitle'])}
              {renderInput('Categories Subtitle', ['content', 'home', 'categoriesSubtitle'])}
              
              <h5 style={{ marginTop: '20px', marginBottom: '12px', fontSize: '13px', fontWeight: '600' }}>Statistics</h5>
              {renderInput('Products Delivered', ['content', 'home', 'statsDelivered'])}
              {renderInput('Products Delivered Label', ['content', 'home', 'statsDeliveredLabel'])}
              {renderInput('Happy Customers', ['content', 'home', 'statsCustomers'])}
              {renderInput('Happy Customers Label', ['content', 'home', 'statsCustomersLabel'])}
              {renderInput('Customer Rating', ['content', 'home', 'statsRating'])}
              {renderInput('Customer Rating Label', ['content', 'home', 'statsRatingLabel'])}
              {renderInput('Total Products', ['content', 'home', 'statsProducts'])}
              {renderInput('Total Products Label', ['content', 'home', 'statsProductsLabel'])}
              {renderInput('Countries Served', ['content', 'home', 'statsCountries'])}
              {renderInput('Countries Served Label', ['content', 'home', 'statsCountriesLabel'])}
            </div>

            {/* About Content */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>About Page</h4>
              {renderInput('Page Title', ['content', 'about', 'title'])}
              {renderInput('Page Subtitle', ['content', 'about', 'subtitle'])}
              {renderTextarea('Page Description', ['content', 'about', 'description'])}
              {renderInput('Hero Title', ['content', 'about', 'heroTitle'])}
              {renderInput('Hero Subtitle', ['content', 'about', 'heroSubtitle'])}
              {renderInput('Story Title', ['content', 'about', 'storyTitle'])}
              {renderTextarea('Story Paragraph 1', ['content', 'about', 'storyParagraph1'])}
              {renderTextarea('Story Paragraph 2', ['content', 'about', 'storyParagraph2'])}
              {renderTextarea('Story Paragraph 3', ['content', 'about', 'storyParagraph3'])}
              {renderInput('Team Title', ['content', 'about', 'teamTitle'])}
              {renderInput('Team Subtitle', ['content', 'about', 'teamSubtitle'])}
              {renderInput('Mission Title', ['content', 'about', 'missionTitle'])}
              {renderTextarea('Mission Text', ['content', 'about', 'missionText'])}
              {renderInput('Vision Title', ['content', 'about', 'visionTitle'])}
              {renderTextarea('Vision Text', ['content', 'about', 'visionText'])}
              {renderInput('Values Title', ['content', 'about', 'valuesTitle'])}
              {renderTextarea('Values Text', ['content', 'about', 'valuesText'])}
            </div>

            {/* Footer Content */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ marginBottom: '16px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Footer</h4>
              {renderTextarea('Company Description', ['content', 'footer', 'companyDescription'])}
              {renderInput('Contact Address', ['content', 'footer', 'contactAddress'])}
              {renderInput('Contact Phone', ['content', 'footer', 'contactPhone'])}
              {renderInput('Contact Email', ['content', 'footer', 'contactEmail'])}
              {renderInput('Quick Links Title', ['content', 'footer', 'quickLinksTitle'])}
              {renderInput('Customer Service Title', ['content', 'footer', 'customerServiceTitle'])}
              {renderInput('Newsletter Title', ['content', 'footer', 'newsletterTitle'])}
              {renderTextarea('Newsletter Description', ['content', 'footer', 'newsletterDescription'])}
              {renderInput('Follow Us Title', ['content', 'footer', 'followUsTitle'])}
              {renderInput('Copyright Text', ['content', 'footer', 'copyrightText'])}
              {renderInput('Payment Methods Text', ['content', 'footer', 'paymentMethodsText'])}
            </div>
          </div>
        )}

        {activeSection === 'sizing' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Sizing Settings</h3>
            
            {/* Heights */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Heights</h4>
              {renderInput('Navbar Height', ['sizing', 'heights', 'navbar'])}
              {renderInput('Hero Height', ['sizing', 'heights', 'hero'])}
              {renderInput('Footer Height', ['sizing', 'heights', 'footer'])}
              
              <h5 style={{ marginTop: '16px', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>Button Heights</h5>
              {renderInput('Small Button', ['sizing', 'heights', 'button', 'small'])}
              {renderInput('Medium Button', ['sizing', 'heights', 'button', 'medium'])}
              {renderInput('Large Button', ['sizing', 'heights', 'button', 'large'])}
            </div>

            {/* Text Sizes */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Text Sizes</h4>
              {renderInput('Extra Small', ['sizing', 'textSizes', 'xs'])}
              {renderInput('Small', ['sizing', 'textSizes', 'sm'])}
              {renderInput('Base', ['sizing', 'textSizes', 'base'])}
              {renderInput('Large', ['sizing', 'textSizes', 'lg'])}
              {renderInput('Extra Large', ['sizing', 'textSizes', 'xl'])}
              {renderInput('2X Large', ['sizing', 'textSizes', '2xl'])}
              {renderInput('3X Large', ['sizing', 'textSizes', '3xl'])}
              {renderInput('4X Large', ['sizing', 'textSizes', '4xl'])}
              {renderInput('5X Large', ['sizing', 'textSizes', '5xl'])}
              {renderInput('6X Large', ['sizing', 'textSizes', '6xl'])}
              {renderInput('Hero Title', ['sizing', 'textSizes', 'heroTitle'])}
              {renderInput('Hero Subtitle', ['sizing', 'textSizes', 'heroSubtitle'])}
              {renderInput('Section Title', ['sizing', 'textSizes', 'sectionTitle'])}
              {renderInput('Card Title', ['sizing', 'textSizes', 'cardTitle'])}
              {renderInput('Card Price', ['sizing', 'textSizes', 'cardPrice'])}
              {renderInput('Button Text', ['sizing', 'textSizes', 'buttonText'])}
              {renderInput('Footer Title', ['sizing', 'textSizes', 'footerTitle'])}
              {renderInput('Navbar Logo', ['sizing', 'textSizes', 'navbarLogo'])}
              {renderInput('Navbar Icon', ['sizing', 'textSizes', 'navbarIcon'])}
              {renderInput('Navbar Link', ['sizing', 'textSizes', 'navbarLink'])}
            </div>

            {/* Font Weights */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Font Weights</h4>
              {renderInput('Light', ['sizing', 'fontWeights', 'light'])}
              {renderInput('Normal', ['sizing', 'fontWeights', 'normal'])}
              {renderInput('Medium', ['sizing', 'fontWeights', 'medium'])}
              {renderInput('Semibold', ['sizing', 'fontWeights', 'semibold'])}
              {renderInput('Bold', ['sizing', 'fontWeights', 'bold'])}
              {renderInput('Extra Bold', ['sizing', 'fontWeights', 'extrabold'])}
            </div>

            {/* Spacing */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Spacing</h4>
              {renderInput('Extra Small', ['sizing', 'spacing', 'xs'])}
              {renderInput('Small', ['sizing', 'spacing', 'sm'])}
              {renderInput('Medium', ['sizing', 'spacing', 'md'])}
              {renderInput('Large', ['sizing', 'spacing', 'lg'])}
              {renderInput('Extra Large', ['sizing', 'spacing', 'xl'])}
              {renderInput('2X Large', ['sizing', 'spacing', '2xl'])}
              {renderInput('3X Large', ['sizing', 'spacing', '3xl'])}
              {renderInput('Container Padding', ['sizing', 'spacing', 'containerPadding'])}
            </div>
          </div>
        )}

        {activeSection === 'colors' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Color Settings</h3>
            
            {/* Navbar Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Navbar</h4>
              {renderInput('Background Color', ['navbar', 'backgroundColor'], 'color')}
              {renderInput('Text Color', ['navbar', 'color'], 'color')}
            </div>

            {/* Button Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Button</h4>
              {renderInput('Background Color', ['button', 'backgroundColor'], 'color')}
              {renderInput('Text Color', ['button', 'color'], 'color')}
            </div>

            {/* Card Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Card</h4>
              {renderInput('Background Color', ['card', 'backgroundColor'], 'color')}
            </div>

            {/* Hero Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Hero Section</h4>
              {renderInput('Background Color', ['hero', 'backgroundColor'], 'color')}
              {renderInput('Text Color', ['hero', 'color'], 'color')}
            </div>

            {/* Footer Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Footer</h4>
              {renderInput('Background Color', ['footer', 'backgroundColor'], 'color')}
              {renderInput('Text Color', ['footer', 'color'], 'color')}
            </div>

            {/* Typography Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Typography</h4>
              {renderInput('Text Color', ['typography', 'color'], 'color')}
            </div>

            {/* Form Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Form Elements</h4>
              {renderInput('Form Background', ['form', 'backgroundColor'], 'color')}
              {renderInput('Input Background', ['input', 'backgroundColor'], 'color')}
              {renderInput('Input Text Color', ['input', 'color'], 'color')}
            </div>

            {/* Page Section Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Page Sections</h4>
              {renderInput('Section Background', ['pageSection', 'backgroundColor'], 'color')}
            </div>

            {/* Category Card Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Category Cards</h4>
              {renderInput('Background Color', ['categoryCard', 'backgroundColor'], 'color')}
              {renderInput('Title Color', ['categoryCard', 'titleColor'], 'color')}
              {renderInput('Description Color', ['categoryCard', 'descriptionColor'], 'color')}
            </div>

            {/* Feature Colors */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Features</h4>
              {renderInput('Icon Background', ['feature', 'iconBackgroundColor'], 'color')}
              {renderInput('Icon Color', ['feature', 'iconColor'], 'color')}
              {renderInput('Title Color', ['feature', 'titleColor'], 'color')}
              {renderInput('Description Color', ['feature', 'descriptionColor'], 'color')}
            </div>
          </div>
        )}

        {activeSection === 'components' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Component Settings</h3>
            
            {/* Navbar */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Navbar</h4>
              {renderInput('Padding', ['navbar', 'padding'])}
              {renderInput('Font Family', ['navbar', 'fontFamily'])}
              {renderInput('Box Shadow', ['navbar', 'boxShadow'])}
            </div>

            {/* Button */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Button</h4>
              {renderInput('Padding', ['button', 'padding'])}
              {renderInput('Border Radius', ['button', 'borderRadius'])}
              {renderInput('Border', ['button', 'border'])}
              {renderInput('Font Size', ['button', 'fontSize'])}
              {renderInput('Font Weight', ['button', 'fontWeight'])}
              {renderInput('Cursor', ['button', 'cursor'])}
              {renderInput('Transition', ['button', 'transition'])}
            </div>

            {/* Card */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Card</h4>
              {renderInput('Border Radius', ['card', 'borderRadius'])}
              {renderInput('Box Shadow', ['card', 'boxShadow'])}
              {renderInput('Padding', ['card', 'padding'])}
              {renderInput('Margin', ['card', 'margin'])}
              {renderInput('Border', ['card', 'border'])}
            </div>

            {/* Hero */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Hero Section</h4>
              {renderInput('Background Image', ['hero', 'backgroundImage'])}
              {renderInput('Min Height', ['hero', 'minHeight'])}
              {renderInput('Padding', ['hero', 'padding'])}
              {renderInput('Text Align', ['hero', 'textAlign'])}
            </div>

            {/* Form */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Form</h4>
              {renderInput('Padding', ['form', 'padding'])}
              {renderInput('Border Radius', ['form', 'borderRadius'])}
              {renderInput('Box Shadow', ['form', 'boxShadow'])}
              {renderInput('Border', ['form', 'border'])}
            </div>

            {/* Input */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Input</h4>
              {renderInput('Padding', ['input', 'padding'])}
              {renderInput('Border', ['input', 'border'])}
              {renderInput('Border Radius', ['input', 'borderRadius'])}
              {renderInput('Font Size', ['input', 'fontSize'])}
              {renderInput('Font Family', ['input', 'fontFamily'])}
              {renderInput('Outline', ['input', 'outline'])}
            </div>
          </div>
        )}

        {activeSection === 'layout' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>Layout Settings</h3>
            
            {/* Product Grid */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Product Grid</h4>
              {renderInput('Display', ['productGrid', 'display'])}
              {renderInput('Grid Template Columns', ['productGrid', 'gridTemplateColumns'])}
              {renderInput('Gap', ['productGrid', 'gap'])}
              {renderInput('Padding', ['productGrid', 'padding'])}
              {renderInput('Margin', ['productGrid', 'margin'])}
            </div>

            {/* Container */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Container</h4>
              {renderInput('Max Width', ['container', 'maxWidth'])}
              {renderInput('Margin', ['container', 'margin'])}
              {renderInput('Padding', ['container', 'padding'])}
            </div>

            {/* Typography */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Typography</h4>
              {renderInput('Font Family', ['typography', 'fontFamily'])}
              {renderInput('Font Size', ['typography', 'fontSize'])}
              {renderInput('Font Weight', ['typography', 'fontWeight'])}
              {renderInput('Line Height', ['typography', 'lineHeight'])}
              {renderInput('Margin', ['typography', 'margin'])}
            </div>

            {/* Page Section */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Page Section</h4>
              {renderInput('Padding', ['pageSection', 'padding'])}
              {renderInput('Background', ['pageSection', 'background'])}
            </div>

            {/* Category Card */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>Category Card</h4>
              {renderInput('Border Radius', ['categoryCard', 'borderRadius'])}
              {renderInput('Padding', ['categoryCard', 'padding'])}
              {renderInput('Box Shadow', ['categoryCard', 'boxShadow'])}
              {renderInput('Border', ['categoryCard', 'border'])}
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div style={{
        padding: '24px',
        borderTop: '1px solid #e5e7eb',
        backgroundColor: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Status Message */}
        {(saveStatus === 'success' || saveStatus === 'error') && (
          <div style={{
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: saveStatus === 'success' ? '#dcfce7' : '#fef2f2',
            border: `1px solid ${saveStatus === 'success' ? '#bbf7d0' : '#fecaca'}`,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '16px' }}>
              {saveStatus === 'success' ? '✅' : '❌'}
            </span>
            <span style={{
              color: saveStatus === 'success' ? '#166534' : '#dc2626',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {saveStatus === 'success' ? 'Theme saved successfully!' : 'Error saving theme'}
            </span>
          </div>
        )}
        
        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '12px'
        }}>
          <button
            onClick={handleSave}
            disabled={isSaving}
            style={{
              flex: 1,
              padding: '14px 20px',
              backgroundColor: isSaving ? '#9ca3af' : '#10b981',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: isSaving ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              if (!isSaving) {
                e.currentTarget.style.backgroundColor = '#059669';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isSaving) {
                e.currentTarget.style.backgroundColor = '#10b981';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
              }
            }}
          >
            {isSaving ? (
              <>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid #ffffff',
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <span>💾</span>
                <span>Save Theme</span>
              </>
            )}
          </button>
          
          <button
            onClick={resetTheme}
            style={{
              padding: '14px 20px',
              backgroundColor: '#ffffff',
              color: '#ef4444',
              border: '2px solid #ef4444',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#ef4444';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#ef4444';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
            }}
          >
            <span>🔄</span>
            <span>Reset</span>
          </button>
        </div>
      </div>
      
      {/* CSS for loading animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}