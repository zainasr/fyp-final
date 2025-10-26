'use client';

import React, { useState } from 'react';
import { useEditorTheme } from '../context/EditorThemeProvider';
import { Theme4 } from './theme4/types/styles';

interface Theme4SidebarProps {
  selectedPage: string;
}

export default function Theme4Sidebar({ selectedPage }: Theme4SidebarProps) {
  const { theme: rawTheme, updateTheme, saveTheme, isSaving } = useEditorTheme();
  const theme = rawTheme as Theme4;

  const [activeTab, setActiveTab] = useState<'visual' | 'content' | 'layout'>('visual');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleNestedUpdate = (path: string[], value: any) => {
    // Create a deep clone of the current theme
    const updatedTheme = JSON.parse(JSON.stringify(theme));
    
    // Navigate to the nested property and update it
    let current = updatedTheme;
    for (let i = 0; i < path.length - 1; i++) {
      if (!current[path[i]]) {
        current[path[i]] = {};
      }
      current = current[path[i]];
    }
    
    // Set the final value
    current[path[path.length - 1]] = value;
    
    // Update the entire theme with the merged result
    updateTheme(updatedTheme);
  };

  // Reusable Components
  const SectionHeader = ({ icon, title, sectionKey }: { icon: string; title: string; sectionKey: string }) => (
    <button
      onClick={() => toggleSection(sectionKey)}
      style={{
        width: '100%',
        padding: '10px 16px',
        background: expandedSections[sectionKey] ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#F9FAFB',
        border: 'none',
        borderBottom: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        color: expandedSections[sectionKey] ? '#FFFFFF' : '#1F2937',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '16px' }}>{icon}</span>
        <span style={{ fontSize: '13px', fontWeight: '600' }}>{title}</span>
      </div>
      <span style={{ fontSize: '12px' }}>
        {expandedSections[sectionKey] ? '▼' : '▶'}
      </span>
    </button>
  );

  const InputField = ({ label, value, onChange, type = 'text', placeholder = '' }: {
    label: string;
    value: any;
    onChange: (value: any) => void;
    type?: string;
    placeholder?: string;
  }) => {
    const [localValue, setLocalValue] = React.useState(value);
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    // Update local value when prop changes
    React.useEffect(() => {
      setLocalValue(value);
    }, [value]);

    const handleChange = (newValue: any) => {
      setLocalValue(newValue);
      
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Set new timeout to update theme after 500ms of no typing
      timeoutRef.current = setTimeout(() => {
        onChange(newValue);
      }, 500);
    };

    const handleBlur = () => {
      // Immediately update on blur
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      onChange(localValue);
    };

    return (
      <div style={{ marginBottom: '10px' }}>
        <label style={{
          display: 'block',
          fontSize: '11px',
          fontWeight: '600',
          color: '#4B5563',
          marginBottom: '4px'
        }}>
          {label}
        </label>
        <input
          type={type}
          value={localValue || ''}
          onChange={(e) => handleChange(type === 'number' ? parseInt(e.target.value) : e.target.value)}
          onBlur={handleBlur}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: type === 'color' ? '4px' : '7px 10px',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '12px',
            outline: 'none',
            height: type === 'color' ? '36px' : 'auto',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = '#667EEA'}
        />
      </div>
    );
  };

  const TextAreaField = ({ label, value, onChange, rows = 2 }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    rows?: number;
  }) => {
    const [localValue, setLocalValue] = React.useState(value);
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    // Update local value when prop changes
    React.useEffect(() => {
      setLocalValue(value);
    }, [value]);

    const handleChange = (newValue: string) => {
      setLocalValue(newValue);
      
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Set new timeout to update theme after 500ms of no typing
      timeoutRef.current = setTimeout(() => {
        onChange(newValue);
      }, 500);
    };

    const handleBlur = () => {
      // Immediately update on blur
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      onChange(localValue);
    };

    return (
      <div style={{ marginBottom: '10px' }}>
        <label style={{
          display: 'block',
          fontSize: '11px',
          fontWeight: '600',
          color: '#4B5563',
          marginBottom: '4px'
        }}>
          {label}
        </label>
        <textarea
          value={localValue || ''}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          rows={rows}
          style={{
            width: '100%',
            padding: '7px 10px',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '12px',
            outline: 'none',
            resize: 'vertical',
            fontFamily: 'inherit',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = '#667EEA'}
        />
      </div>
    );
  };

  const ColorField = ({ label, value, onChange }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
  }) => {
    const [localValue, setLocalValue] = React.useState(value);
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    // Update local value when prop changes
    React.useEffect(() => {
      setLocalValue(value);
    }, [value]);

    const handleColorPickerChange = (newValue: string) => {
      setLocalValue(newValue);
      onChange(newValue); // Update immediately for color picker
    };

    const handleTextChange = (newValue: string) => {
      setLocalValue(newValue);
      
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Set new timeout to update theme after 500ms of no typing
      timeoutRef.current = setTimeout(() => {
        onChange(newValue);
      }, 500);
    };

    const handleBlur = () => {
      // Immediately update on blur
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      onChange(localValue);
    };

    return (
      <div style={{ marginBottom: '10px' }}>
        <label style={{
          display: 'block',
          fontSize: '11px',
          fontWeight: '600',
          color: '#4B5563',
          marginBottom: '4px'
        }}>
          {label}
        </label>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <input
            type="color"
            value={localValue || '#000000'}
            onChange={(e) => handleColorPickerChange(e.target.value)}
            style={{
              width: '40px',
              height: '36px',
              border: '1px solid #E5E7EB',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          />
          <input
            type="text"
            value={localValue || ''}
            onChange={(e) => handleTextChange(e.target.value)}
            onBlur={handleBlur}
            placeholder="#000000"
            style={{
              flex: 1,
              padding: '7px 10px',
              border: '1px solid #E5E7EB',
              borderRadius: '6px',
              fontSize: '12px',
              outline: 'none',
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#667EEA'}
          />
        </div>
      </div>
    );
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: '#FFFFFF',
      borderRight: '2px solid #667EEA'
    }}>
      {/* Custom Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '16px',
        color: '#FFFFFF',
        borderBottom: '3px solid #5568D3'
      }}>
        <h2 style={{
          margin: 0,
          fontSize: '18px',
          fontWeight: '700',
          letterSpacing: '0.5px'
        }}>
          🎨 Theme 4 Sidebar
        </h2>
        <p style={{
          margin: '4px 0 0 0',
          fontSize: '11px',
          opacity: 0.9
        }}>
          Complete Theme Configuration
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        borderBottom: '2px solid #E5E7EB',
        background: '#F9FAFB'
      }}>
        {[
          { key: 'visual', label: 'Visual', icon: '🎨' },
          { key: 'content', label: 'Content', icon: '📝' },
          { key: 'layout', label: 'Layout', icon: '📐' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              background: activeTab === tab.key ? '#FFFFFF' : 'transparent',
              borderBottom: activeTab === tab.key ? '3px solid #667EEA' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              color: activeTab === tab.key ? '#667EEA' : '#6B7280',
              transition: 'all 0.2s',
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable Content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        background: '#FAFAFA'
      }}>
        {/* VISUAL TAB */}
        {activeTab === 'visual' && (
          <>
            {/* COLORS */}
            <div>
              <SectionHeader icon="🎨" title="Brand Colors" sectionKey="colors-brand" />
              {expandedSections['colors-brand'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <ColorField label="Primary" value={theme?.visuals?.colors?.brand?.primary} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'brand', 'primary'], v)} />
                  <ColorField label="Secondary" value={theme?.visuals?.colors?.brand?.secondary} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'brand', 'secondary'], v)} />
                  <ColorField label="Accent" value={theme?.visuals?.colors?.brand?.accent} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'brand', 'accent'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="📄" title="Text Colors" sectionKey="colors-text" />
              {expandedSections['colors-text'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <ColorField label="Primary" value={theme?.visuals?.colors?.text?.primary} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'text', 'primary'], v)} />
                  <ColorField label="Secondary" value={theme?.visuals?.colors?.text?.secondary} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'text', 'secondary'], v)} />
                  <ColorField label="Inverse" value={theme?.visuals?.colors?.text?.inverse} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'text', 'inverse'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="🖼️" title="Background Colors" sectionKey="colors-bg" />
              {expandedSections['colors-bg'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <ColorField label="Main" value={theme?.visuals?.colors?.background?.main} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'background', 'main'], v)} />
                  <ColorField label="Alt" value={theme?.visuals?.colors?.background?.alt} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'background', 'alt'], v)} />
                  <ColorField label="Dark" value={theme?.visuals?.colors?.background?.dark} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'background', 'dark'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="⚠️" title="State Colors" sectionKey="colors-state" />
              {expandedSections['colors-state'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <ColorField label="Success" value={theme?.visuals?.colors?.state?.success} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'state', 'success'], v)} />
                  <ColorField label="Error" value={theme?.visuals?.colors?.state?.error} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'state', 'error'], v)} />
                  <ColorField label="Warning" value={theme?.visuals?.colors?.state?.warning} onChange={(v) => handleNestedUpdate(['visuals', 'colors', 'state', 'warning'], v)} />
                </div>
              )}
            </div>

            {/* TYPOGRAPHY */}
            <div>
              <SectionHeader icon="✍️" title="Fonts" sectionKey="fonts" />
              {expandedSections['fonts'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Heading Font" value={theme?.visuals?.typography?.fonts?.heading} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'fonts', 'heading'], v)} />
                  <InputField label="Body Font" value={theme?.visuals?.typography?.fonts?.body} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'fonts', 'body'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="📏" title="Font Sizes" sectionKey="sizes" />
              {expandedSections['sizes'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Title" value={theme?.visuals?.typography?.sizes?.title} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'sizes', 'title'], v)} />
                  <InputField label="Subtitle" value={theme?.visuals?.typography?.sizes?.subtitle} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'sizes', 'subtitle'], v)} />
                  <InputField label="Heading" value={theme?.visuals?.typography?.sizes?.heading} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'sizes', 'heading'], v)} />
                  <InputField label="Body" value={theme?.visuals?.typography?.sizes?.body} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'sizes', 'body'], v)} />
                  <InputField label="Small" value={theme?.visuals?.typography?.sizes?.small} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'sizes', 'small'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="💪" title="Font Weights" sectionKey="weights" />
              {expandedSections['weights'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Normal" value={theme?.visuals?.typography?.weights?.normal} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'weights', 'normal'], v)} type="number" />
                  <InputField label="Medium" value={theme?.visuals?.typography?.weights?.medium} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'weights', 'medium'], v)} type="number" />
                  <InputField label="Semibold" value={theme?.visuals?.typography?.weights?.semibold} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'weights', 'semibold'], v)} type="number" />
                  <InputField label="Bold" value={theme?.visuals?.typography?.weights?.bold} onChange={(v) => handleNestedUpdate(['visuals', 'typography', 'weights', 'bold'], v)} type="number" />
                </div>
              )}
            </div>

            {/* EFFECTS */}
            <div>
              <SectionHeader icon="✨" title="Shadows" sectionKey="shadows" />
              {expandedSections['shadows'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Small" value={theme?.visuals?.effects?.shadows?.small} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'shadows', 'small'], v)} />
                  <InputField label="Medium" value={theme?.visuals?.effects?.shadows?.medium} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'shadows', 'medium'], v)} />
                  <InputField label="Large" value={theme?.visuals?.effects?.shadows?.large} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'shadows', 'large'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="⬜" title="Border Radius" sectionKey="radius" />
              {expandedSections['radius'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Small" value={theme?.visuals?.effects?.radius?.small} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'radius', 'small'], v)} />
                  <InputField label="Medium" value={theme?.visuals?.effects?.radius?.medium} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'radius', 'medium'], v)} />
                  <InputField label="Large" value={theme?.visuals?.effects?.radius?.large} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'radius', 'large'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="⚡" title="Transitions" sectionKey="transitions" />
              {expandedSections['transitions'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Fast" value={theme?.visuals?.effects?.transitions?.fast} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'transitions', 'fast'], v)} />
                  <InputField label="Normal" value={theme?.visuals?.effects?.transitions?.normal} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'transitions', 'normal'], v)} />
                  <InputField label="Slow" value={theme?.visuals?.effects?.transitions?.slow} onChange={(v) => handleNestedUpdate(['visuals', 'effects', 'transitions', 'slow'], v)} />
                </div>
              )}
            </div>

            {/* NAVBAR */}
            <div>
              <SectionHeader icon="🧭" title="Navbar" sectionKey="navbar" />
              {expandedSections['navbar'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Height" value={theme?.navbar?.height} onChange={(v) => handleNestedUpdate(['navbar', 'height'], v)} />
                  <ColorField label="Background" value={theme?.navbar?.background} onChange={(v) => handleNestedUpdate(['navbar', 'background'], v)} />
                  <InputField label="Logo Icon" value={theme?.navbar?.logo?.icon} onChange={(v) => handleNestedUpdate(['navbar', 'logo', 'icon'], v)} />
                  <ColorField label="Logo Color" value={theme?.navbar?.logo?.color} onChange={(v) => handleNestedUpdate(['navbar', 'logo', 'color'], v)} />
                  <ColorField label="Link Color" value={theme?.navbar?.links?.color} onChange={(v) => handleNestedUpdate(['navbar', 'links', 'color'], v)} />
                  <ColorField label="Link Hover" value={theme?.navbar?.links?.hoverColor} onChange={(v) => handleNestedUpdate(['navbar', 'links', 'hoverColor'], v)} />
                </div>
              )}
            </div>

            {/* BUTTONS */}
            <div>
              <SectionHeader icon="🔘" title="Buttons" sectionKey="buttons" />
              {expandedSections['buttons'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: '600', margin: '0 0 8px 0' }}>Size - Medium</h4>
                  <InputField label="Padding" value={theme?.components?.button?.sizes?.medium?.padding} onChange={(v) => handleNestedUpdate(['components', 'button', 'sizes', 'medium', 'padding'], v)} />
                  <InputField label="Font Size" value={theme?.components?.button?.sizes?.medium?.fontSize} onChange={(v) => handleNestedUpdate(['components', 'button', 'sizes', 'medium', 'fontSize'], v)} />
                  <h4 style={{ fontSize: '11px', fontWeight: '600', margin: '12px 0 8px 0' }}>Primary Variant</h4>
                  <InputField label="Background" value={theme?.components?.button?.variants?.primary?.background} onChange={(v) => handleNestedUpdate(['components', 'button', 'variants', 'primary', 'background'], v)} />
                  <ColorField label="Color" value={theme?.components?.button?.variants?.primary?.color} onChange={(v) => handleNestedUpdate(['components', 'button', 'variants', 'primary', 'color'], v)} />
                </div>
              )}
            </div>

            {/* COMPONENTS */}
            <div>
              <SectionHeader icon="🎴" title="Card" sectionKey="card" />
              {expandedSections['card'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Padding" value={theme?.components?.card?.padding} onChange={(v) => handleNestedUpdate(['components', 'card', 'padding'], v)} />
                  <InputField label="Shadow" value={theme?.components?.card?.shadow} onChange={(v) => handleNestedUpdate(['components', 'card', 'shadow'], v)} />
                  <InputField label="Hover Transform" value={theme?.components?.card?.hover?.transform} onChange={(v) => handleNestedUpdate(['components', 'card', 'hover', 'transform'], v)} />
                </div>
              )}
            </div>
          </>
        )}

        {/* CONTENT TAB */}
        {activeTab === 'content' && (
          <>
            {/* TOPBAR */}
            <div>
              <SectionHeader icon="🔝" title="Top Bar" sectionKey="topbar" />
              {expandedSections['topbar'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Message" value={theme?.content?.topbar?.message} onChange={(v) => handleNestedUpdate(['content', 'topbar', 'message'], v)} />
                  <InputField label="Link" value={theme?.content?.topbar?.link} onChange={(v) => handleNestedUpdate(['content', 'topbar', 'link'], v)} />
                </div>
              )}
            </div>

            {/* HOME PAGE */}
            <div>
              <SectionHeader icon="🏠" title="Home - Hero" sectionKey="home-hero" />
              {expandedSections['home-hero'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Hero Title" value={theme?.content?.home?.heroTitle} onChange={(v) => handleNestedUpdate(['content', 'home', 'heroTitle'], v)} />
                  <TextAreaField label="Hero Description" value={theme?.content?.home?.heroDescription} onChange={(v) => handleNestedUpdate(['content', 'home', 'heroDescription'], v)} rows={3} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="📖" title="Home - Brand Story" sectionKey="home-story" />
              {expandedSections['home-story'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Story Title" value={theme?.content?.home?.brandStoryTitle} onChange={(v) => handleNestedUpdate(['content', 'home', 'brandStoryTitle'], v)} />
                  <TextAreaField label="Story Text" value={theme?.content?.home?.brandStoryText} onChange={(v) => handleNestedUpdate(['content', 'home', 'brandStoryText'], v)} rows={4} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="⭐" title="Home - Featured Products" sectionKey="home-featured" />
              {expandedSections['home-featured'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Title" value={theme?.pages?.home?.featuredProducts?.title} onChange={(v) => handleNestedUpdate(['pages', 'home', 'featuredProducts', 'title'], v)} />
                  <InputField label="Subtitle" value={theme?.pages?.home?.featuredProducts?.subtitle} onChange={(v) => handleNestedUpdate(['pages', 'home', 'featuredProducts', 'subtitle'], v)} />
                  <InputField label="Badge Text" value={theme?.pages?.home?.featuredProducts?.badge?.text} onChange={(v) => handleNestedUpdate(['pages', 'home', 'featuredProducts', 'badge', 'text'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="📊" title="Home - Categories" sectionKey="home-categories" />
              {expandedSections['home-categories'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Title" value={theme?.pages?.home?.trendingCategories?.title} onChange={(v) => handleNestedUpdate(['pages', 'home', 'trendingCategories', 'title'], v)} />
                  <InputField label="Subtitle" value={theme?.pages?.home?.trendingCategories?.subtitle} onChange={(v) => handleNestedUpdate(['pages', 'home', 'trendingCategories', 'subtitle'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="🎥" title="Home - YouTube Video" sectionKey="home-video" />
              {expandedSections['home-video'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Video Title" value={theme?.pages?.home?.youtubeVideo?.title} onChange={(v) => handleNestedUpdate(['pages', 'home', 'youtubeVideo', 'title'], v)} />
                  <InputField label="Video Subtitle" value={theme?.pages?.home?.youtubeVideo?.subtitle} onChange={(v) => handleNestedUpdate(['pages', 'home', 'youtubeVideo', 'subtitle'], v)} />
                  <InputField label="Video URL" value={theme?.pages?.home?.youtubeVideo?.videoUrl} onChange={(v) => handleNestedUpdate(['pages', 'home', 'youtubeVideo', 'videoUrl'], v)} />
                  <InputField label="Badge Text" value={theme?.pages?.home?.youtubeVideo?.badge?.text} onChange={(v) => handleNestedUpdate(['pages', 'home', 'youtubeVideo', 'badge', 'text'], v)} />
                </div>
              )}
            </div>

            {/* ABOUT PAGE */}
            <div>
              <SectionHeader icon="ℹ️" title="About - Hero" sectionKey="about-hero" />
              {expandedSections['about-hero'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Hero Title" value={theme?.content?.about?.heroTitle} onChange={(v) => handleNestedUpdate(['content', 'about', 'heroTitle'], v)} />
                  <InputField label="Hero Subtitle" value={theme?.content?.about?.heroSubtitle} onChange={(v) => handleNestedUpdate(['content', 'about', 'heroSubtitle'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="📜" title="About - Story" sectionKey="about-story" />
              {expandedSections['about-story'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Story Title" value={theme?.content?.about?.storyTitle} onChange={(v) => handleNestedUpdate(['content', 'about', 'storyTitle'], v)} />
                  <TextAreaField label="Paragraph 1" value={theme?.content?.about?.storyParagraph1} onChange={(v) => handleNestedUpdate(['content', 'about', 'storyParagraph1'], v)} />
                  <TextAreaField label="Paragraph 2" value={theme?.content?.about?.storyParagraph2} onChange={(v) => handleNestedUpdate(['content', 'about', 'storyParagraph2'], v)} />
                  <TextAreaField label="Paragraph 3" value={theme?.content?.about?.storyParagraph3} onChange={(v) => handleNestedUpdate(['content', 'about', 'storyParagraph3'], v)} />
                </div>
              )}
            </div>

            <div>
              <SectionHeader icon="🎯" title="About - Mission & Vision" sectionKey="about-mission" />
              {expandedSections['about-mission'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Mission Title" value={theme?.content?.about?.missionTitle} onChange={(v) => handleNestedUpdate(['content', 'about', 'missionTitle'], v)} />
                  <TextAreaField label="Mission Text" value={theme?.content?.about?.missionText} onChange={(v) => handleNestedUpdate(['content', 'about', 'missionText'], v)} />
                  <InputField label="Vision Title" value={theme?.content?.about?.visionTitle} onChange={(v) => handleNestedUpdate(['content', 'about', 'visionTitle'], v)} />
                  <TextAreaField label="Vision Text" value={theme?.content?.about?.visionText} onChange={(v) => handleNestedUpdate(['content', 'about', 'visionText'], v)} />
                </div>
              )}
            </div>

            {/* SHOP PAGE */}
            <div>
              <SectionHeader icon="🛍️" title="Shop Page" sectionKey="shop" />
              {expandedSections['shop'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Hero Title" value={theme?.content?.shop?.heroTitle} onChange={(v) => handleNestedUpdate(['content', 'shop', 'heroTitle'], v)} />
                  <InputField label="Hero Subtitle" value={theme?.content?.shop?.heroSubtitle} onChange={(v) => handleNestedUpdate(['content', 'shop', 'heroSubtitle'], v)} />
                  <InputField label="Featured Title" value={theme?.content?.shop?.featuredTitle} onChange={(v) => handleNestedUpdate(['content', 'shop', 'featuredTitle'], v)} />
                  <InputField label="Featured Subtitle" value={theme?.content?.shop?.featuredSubtitle} onChange={(v) => handleNestedUpdate(['content', 'shop', 'featuredSubtitle'], v)} />
                </div>
              )}
            </div>

            {/* CATEGORIES PAGE */}
            <div>
              <SectionHeader icon="📂" title="Categories Page" sectionKey="categories" />
              {expandedSections['categories'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Page Title" value={theme?.content?.categories?.pageTitle} onChange={(v) => handleNestedUpdate(['content', 'categories', 'pageTitle'], v)} />
                  <InputField label="Page Description" value={theme?.content?.categories?.pageDescription} onChange={(v) => handleNestedUpdate(['content', 'categories', 'pageDescription'], v)} />
                  <InputField label="CTA Title" value={theme?.content?.categories?.ctaTitle} onChange={(v) => handleNestedUpdate(['content', 'categories', 'ctaTitle'], v)} />
                  <InputField label="CTA Description" value={theme?.content?.categories?.ctaDescription} onChange={(v) => handleNestedUpdate(['content', 'categories', 'ctaDescription'], v)} />
                </div>
              )}
            </div>

            {/* CART PAGE */}
            <div>
              <SectionHeader icon="🛒" title="Cart Page" sectionKey="cart" />
              {expandedSections['cart'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Empty Cart Title" value={theme?.content?.cart?.emptyTitle} onChange={(v) => handleNestedUpdate(['content', 'cart', 'emptyTitle'], v)} />
                  <InputField label="Empty Cart Description" value={theme?.content?.cart?.emptyDescription} onChange={(v) => handleNestedUpdate(['content', 'cart', 'emptyDescription'], v)} />
                </div>
              )}
            </div>
          </>
        )}

        {/* LAYOUT TAB */}
        {activeTab === 'layout' && (
          <>
            {/* CONTAINER */}
            <div>
              <SectionHeader icon="📦" title="Container" sectionKey="container" />
              {expandedSections['container'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Max Width" value={theme?.layout?.container?.maxWidth} onChange={(v) => handleNestedUpdate(['layout', 'container', 'maxWidth'], v)} />
                  <InputField label="Padding" value={theme?.layout?.container?.padding} onChange={(v) => handleNestedUpdate(['layout', 'container', 'padding'], v)} />
                </div>
              )}
            </div>

            {/* GRID */}
            <div>
              <SectionHeader icon="⚡" title="Grid" sectionKey="grid" />
              {expandedSections['grid'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Gap" value={theme?.layout?.grid?.gap} onChange={(v) => handleNestedUpdate(['layout', 'grid', 'gap'], v)} />
                  <InputField label="Columns" value={theme?.layout?.grid?.columns} onChange={(v) => handleNestedUpdate(['layout', 'grid', 'columns'], v)} />
                </div>
              )}
            </div>

            {/* SECTION */}
            <div>
              <SectionHeader icon="📐" title="Section Spacing" sectionKey="section" />
              {expandedSections['section'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: '600', margin: '0 0 8px 0' }}>Padding</h4>
                  <InputField label="Top" value={theme?.layout?.section?.padding?.top} onChange={(v) => handleNestedUpdate(['layout', 'section', 'padding', 'top'], v)} />
                  <InputField label="Bottom" value={theme?.layout?.section?.padding?.bottom} onChange={(v) => handleNestedUpdate(['layout', 'section', 'padding', 'bottom'], v)} />
                  <InputField label="Horizontal" value={theme?.layout?.section?.padding?.horizontal} onChange={(v) => handleNestedUpdate(['layout', 'section', 'padding', 'horizontal'], v)} />
                  <h4 style={{ fontSize: '11px', fontWeight: '600', margin: '12px 0 8px 0' }}>Margin</h4>
                  <InputField label="Top" value={theme?.layout?.section?.margin?.top} onChange={(v) => handleNestedUpdate(['layout', 'section', 'margin', 'top'], v)} />
                  <InputField label="Bottom" value={theme?.layout?.section?.margin?.bottom} onChange={(v) => handleNestedUpdate(['layout', 'section', 'margin', 'bottom'], v)} />
                </div>
              )}
            </div>

            {/* HOME HERO */}
            <div>
              <SectionHeader icon="🎬" title="Home - Hero Section" sectionKey="layout-hero" />
              {expandedSections['layout-hero'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Height" value={theme?.pages?.home?.hero?.height} onChange={(v) => handleNestedUpdate(['pages', 'home', 'hero', 'height'], v)} />
                  <InputField label="Overlay" value={theme?.pages?.home?.hero?.overlay} onChange={(v) => handleNestedUpdate(['pages', 'home', 'hero', 'overlay'], v)} />
                </div>
              )}
            </div>

            {/* SHOP SETTINGS */}
            <div>
              <SectionHeader icon="🏪" title="Shop - Layout" sectionKey="layout-shop" />
              {expandedSections['layout-shop'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <InputField label="Sidebar Width" value={theme?.pages?.shop?.sidebar?.width} onChange={(v) => handleNestedUpdate(['pages', 'shop', 'sidebar', 'width'], v)} />
                  <ColorField label="Sidebar Background" value={theme?.pages?.shop?.sidebar?.background} onChange={(v) => handleNestedUpdate(['pages', 'shop', 'sidebar', 'background'], v)} />
                  <InputField label="Grid Columns" value={theme?.pages?.shop?.products?.grid?.columns} onChange={(v) => handleNestedUpdate(['pages', 'shop', 'products', 'grid', 'columns'], v)} type="number" />
                  <InputField label="Grid Gap" value={theme?.pages?.shop?.products?.grid?.gap} onChange={(v) => handleNestedUpdate(['pages', 'shop', 'products', 'grid', 'gap'], v)} />
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div>
              <SectionHeader icon="🦶" title="Footer" sectionKey="layout-footer" />
              {expandedSections['layout-footer'] && (
                <div style={{ padding: '12px', background: '#FFFFFF' }}>
                  <ColorField label="Background" value={theme?.components?.footer?.background} onChange={(v) => handleNestedUpdate(['components', 'footer', 'background'], v)} />
                  <InputField label="Padding" value={theme?.components?.footer?.padding} onChange={(v) => handleNestedUpdate(['components', 'footer', 'padding'], v)} />
                  <InputField label="Grid Columns" value={theme?.components?.footer?.grid?.columns} onChange={(v) => handleNestedUpdate(['components', 'footer', 'grid', 'columns'], v)} type="number" />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Save Button */}
      <div style={{
        padding: '14px',
        borderTop: '3px solid #667EEA',
        background: 'linear-gradient(to top, #F9FAFB, #FFFFFF)'
      }}>
        <button
          onClick={saveTheme}
          disabled={isSaving}
          style={{
            width: '100%',
            padding: '12px',
            background: isSaving ? '#9CA3AF' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '700',
            cursor: isSaving ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (!isSaving) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(102, 126, 234, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 6px rgba(102, 126, 234, 0.3)';
          }}
        >
          {isSaving ? '💾 Saving Changes...' : '💾 Save Theme Configuration'}
        </button>
      </div>
    </div>
  );
}
