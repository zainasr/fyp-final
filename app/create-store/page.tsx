'use client';

import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function CreateStore() {
  const { theme, setCustomTheme } = useTheme();
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#007bff');
  const [secondaryColor, setSecondaryColor] = useState('#6c757d');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<any | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGenerated(null);
    try {
      const res = await fetch('/api/generate-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeName, description, primaryColor, secondaryColor })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to generate theme');
      }
      setGenerated(data.theme);
    } catch (err: any) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = () => {
    if (generated) {
      setCustomTheme(generated);
      // Redirect to preview page to see the applied theme
      window.location.href = '/preview';
    }
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h1 style={{ marginBottom: '1rem' }}>Create Your Store Theme</h1>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>Provide basic info and color preferences. We'll ask Gemini to tailor the theme.</p>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <label>
              <div style={{ marginBottom: '0.25rem' }}>Store Name</div>
              <input value={storeName} onChange={(e) => setStoreName(e.target.value)} required style={{ width: '100%', padding: '0.75rem', border: '1px solid #e9ecef', borderRadius: '8px' }} />
            </label>
            <label>
              <div style={{ marginBottom: '0.25rem' }}>Description</div>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} style={{ width: '100%', padding: '0.75rem', border: '1px solid #e9ecef', borderRadius: '8px' }} />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <label>
                <div style={{ marginBottom: '0.25rem' }}>Primary Color</div>
                <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} style={{ width: '100%', height: '42px', padding: 0, border: '1px solid #e9ecef', borderRadius: '8px' }} />
              </label>
              <label>
                <div style={{ marginBottom: '0.25rem' }}>Secondary Color</div>
                <input type="color" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} style={{ width: '100%', height: '42px', padding: 0, border: '1px solid #e9ecef', borderRadius: '8px' }} />
              </label>
            </div>
            <button type="submit" disabled={loading} style={{ padding: '0.75rem 1.25rem', borderRadius: '8px', border: 'none', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' }}>
              {loading ? 'Generating…' : 'Generate Theme'}
            </button>
          </form>
          {error && <div style={{ marginTop: '1rem', color: '#dc3545' }}>{error}</div>}
          {generated && (
            <div style={{ marginTop: '1.5rem' }}>
              <button onClick={applyTheme} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #e9ecef', background: 'white', cursor: 'pointer' }}>Apply Theme</button>
            </div>
          )}
          
          {/* Test button to apply a simple custom theme */}
          <div style={{ marginTop: '1rem' }}>
            <button onClick={() => {
              const testTheme = {
                ...theme,
                brand: {
                  ...theme.brand,
                  logoText: 'TestStore Pro'
                },
                content: {
                  ...theme.content,
                  home: {
                    ...theme.content.home,
                    heroTitle: 'TEST CUSTOM THEME WORKS!',
                    heroDescription: 'This is a test custom theme to verify the functionality.'
                  },
                  footer: {
                    ...theme.content.footer,
                    companyDescription: 'TestStore Pro - Your premium testing destination for custom themes and amazing products.',
                    contactAddress: '123 Test Street, Theme City, TC 12345',
                    contactPhone: '+1 (555) TEST-123',
                    contactEmail: 'hello@teststorepro.com',
                    copyrightText: '© 2024 TestStore Pro. All rights reserved.'
                  }
                }
              };
              // Apply test theme
              setCustomTheme(testTheme);
              setTimeout(() => {
                window.location.href = '/preview';
              }, 500);
            }} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #28a745', background: '#28a745', color: 'white', cursor: 'pointer' }}>
              Test Apply Custom Theme
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginBottom: '1rem' }}>Live Preview</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ background: theme.hero.backgroundImage || '#eee', color: theme.typography.color, borderRadius: '8px', padding: '1rem' }}>
              <div style={{ fontSize: theme.sizing.textSizes.navbarLogo, fontWeight: theme.sizing.fontWeights.bold }}>{theme.brand.logoText}</div>
              <div style={{ opacity: 0.8 }}>{theme.brand.tagline}</div>
            </div>
            <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '1rem' }}>
              <div style={{ fontSize: theme.sizing.textSizes.sectionTitle, fontWeight: theme.sizing.fontWeights.bold }}>Buttons</div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button style={{ ...theme.button }}>Primary</button>
                <button style={{ ...theme.button, backgroundColor: 'white', color: '#333', border: '1px solid #e9ecef' }}>Outline</button>
              </div>
            </div>
            <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '1rem' }}>
              <div style={{ fontSize: theme.sizing.textSizes.sectionTitle, fontWeight: theme.sizing.fontWeights.bold }}>Card</div>
              <div style={{ ...theme.card }}>Sample product card area</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


