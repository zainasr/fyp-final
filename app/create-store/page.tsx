'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTheme } from '../../context/ThemeContext';

function CreateStoreContent() {
  const { theme, setCustomTheme } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editStoreId = searchParams.get('edit');
  
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#007bff');
  const [secondaryColor, setSecondaryColor] = useState('#6c757d');
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<any | null>(null);
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    checkAuth();
    if (editStoreId) {
      setIsEditing(true);
      loadStoreForEdit(editStoreId);
    }
  }, [editStoreId]);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        router.push('/login');
        return;
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      router.push('/login');
      return;
    } finally {
      setAuthLoading(false);
    }
  };

  const loadStoreForEdit = async (storeId: string) => {
    try {
      const response = await fetch(`/api/stores/${storeId}`);
      if (response.ok) {
        const data = await response.json();
        const store = data.store;
        setStoreName(store.display_name || store.store_name);
        setDescription(store.description || '');
        
        if (store.theme_data) {
          const theme = JSON.parse(store.theme_data);
          setPrimaryColor(theme.primaryColor || '#007bff');
          setSecondaryColor(theme.secondaryColor || '#6c757d');
          setGenerated(theme);
        }
      } else {
        setError('Failed to load store for editing');
      }
    } catch (error) {
      setError('Error loading store data');
    }
  };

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

  const saveStore = async () => {
    if (!generated || !storeName.trim()) {
      setError('Please generate a theme first and provide a store name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const url = isEditing ? `/api/stores/${editStoreId}` : '/api/stores';
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: storeName.trim().toLowerCase().replace(/[^a-z0-9]/g, '-'),
          description: description.trim(),
          theme: generated
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Store created/updated successfully
        router.push('/dashboard');
      } else {
        setError(data.error || `Failed to ${isEditing ? 'update' : 'create'} store`);
      }
    } catch (error) {
      setError(`Network error while ${isEditing ? 'updating' : 'creating'} store`);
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

  if (authLoading) {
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
          color: '#6b7280'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading...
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

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h1 style={{ margin: 0 }}>{isEditing ? 'Edit Store Theme' : 'Create Your Store Theme'}</h1>
            <button
              onClick={() => router.push('/dashboard')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Back to Dashboard
            </button>
          </div>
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
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <button 
                onClick={saveStore} 
                disabled={loading}
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '8px', 
                  border: 'none', 
                  background: '#28a745', 
                  color: 'white', 
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.6 : 1
                }}
              >
                {loading ? (isEditing ? 'Updating...' : 'Saving...') : (isEditing ? 'Update Store' : 'Save Store')}
              </button>
              <button 
                onClick={applyTheme} 
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '8px', 
                  border: '1px solid #e9ecef', 
                  background: 'white', 
                  cursor: 'pointer' 
                }}
              >
                Preview Theme
              </button>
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

export default function CreateStore() {
  return (
    <Suspense fallback={
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          textAlign: 'center',
          color: '#6b7280'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    }>
      <CreateStoreContent />
    </Suspense>
  );
}




