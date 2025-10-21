'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

import { EditorThemeProvider, useEditorTheme } from '../../../context/EditorThemeProvider';
import ThemeSidebar from '../../../components/ThemeSidebar';
import Theme2Sidebar from '../../../components/Theme2Sidebar';
import AIChatSidebar from '../../../components/AIChatSidebar';
import PageSelector from '../../../components/PageSelector';
import PreviewFrame from '../../../components/PreviewFrame';
import { ThemeConfig } from '../../../types/styles';
import { defaultTheme } from '../../../config/defaultTheme';

interface StoreData {
  id: number;
  store_name: string;
  display_name: string;
  description: string;



  theme_version?: number;
  theme?: ThemeConfig;
}

// Inner component that has access to EditorThemeProvider
function EditorContent({ storeName }: { storeName: string }) {
  const { themeVersion } = useEditorTheme();
  const [selectedPage, setSelectedPage] = useState('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const handlePageChange = (page: string) => {
    setSelectedPage(page);
  };

  const handlePreview = () => {
    const previewUrl = `/${storeName}/preview`;
    window.open(previewUrl, '_blank');
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      backgroundColor: '#f9fafb',
      overflow: 'hidden'
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarCollapsed ? '60px' : '320px',
        transition: 'width 0.3s ease',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Sidebar Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#ffffff'
        }}>
          {!sidebarCollapsed && (
            <div>
              <h1 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1f2937',
                margin: 0
              }}>
                {themeVersion === 2 ? 'Theme 2 Editor' : 'Theme Editor'}
              </h1>
              <p style={{
                fontSize: '12px',
                color: '#6b7280',
                margin: '4px 0 0 0'
              }}>
                {storeName}
              </p>
            </div>
          )}
          
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              padding: '8px',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              color: '#6b7280',
              fontSize: '16px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
              e.currentTarget.style.color = '#374151';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#6b7280';
            }}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>
        
        {/* Sidebar Content - Conditional based on themeVersion */}
        {!sidebarCollapsed && (
          <div style={{
            flex: 1,
            overflow: 'auto'
          }}>
            {themeVersion === 2 ? (
              <Theme2Sidebar selectedPage={selectedPage} />
            ) : (
              <ThemeSidebar selectedPage={selectedPage} />
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Top Bar */}
        <div style={{
          padding: '16px 24px',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <PageSelector
            selectedPage={selectedPage}
            onPageChange={handlePageChange}
            onPreview={handlePreview}
            storeName={storeName}
          />
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <button
              onClick={() => setAiChatOpen(!aiChatOpen)}
              style={{
                padding: '10px 16px',
                backgroundColor: aiChatOpen ? '#7c3aed' : '#3b82f6',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span style={{ fontSize: '16px' }}>🤖</span>
              <span>{aiChatOpen ? 'Close AI Chat' : 'Edit with AI'}</span>
            </button>
            
            <span style={{
              fontSize: '14px',
              color: '#6b7280'
            }}>
              Editing: <strong style={{ color: '#1f2937' }}>{selectedPage}</strong>
            </span>
          </div>
        </div>

        {/* Preview Frame */}
        <PreviewFrame
          selectedPage={selectedPage}
          storeName={storeName}
        />
      </div>
      
      {/* AI Chat Sidebar */}
      <AIChatSidebar
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        storeName={storeName}
        selectedPage={selectedPage}
      />
    </div>
  );
}


export default function EditorPage() {
  const params = useParams();
  const storeName = params.storename as string;
  
  const [storeData, setStoreData] = useState<StoreData | null>(null);
  const [initialTheme, setInitialTheme] = useState<ThemeConfig>(defaultTheme);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch store data and theme from database
  useEffect(() => {
    const fetchStoreData = async () => {
      if (!storeName) return;
      
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/stores/by-name/${storeName}`);
        
        if (response.ok) {
          const data = await response.json();
          const store = data.store;
          
          setStoreData(store);
          
          // Set initial theme from store data or use default
          if (store.theme) {
            setInitialTheme({ ...defaultTheme, ...store.theme });
          } else {
            setInitialTheme(defaultTheme);
          }
        } else if (response.status === 404) {
          setError(`Store "${storeName}" not found`);
        } else {
          setError('Failed to load store data');
        }
      } catch (err) {
        console.error('Error fetching store data:', err);
        setError('Network error while loading store data');
      } finally {
        setLoading(false);
      }
    };

    fetchStoreData();
  }, [storeName]);

  // Loading state
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#f9fafb'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <span style={{
            fontSize: '16px',
            color: '#6b7280',
            fontWeight: '500'
          }}>
            Loading editor...
          </span>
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
  if (error) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#f9fafb'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          textAlign: 'center',
          maxWidth: '400px',
          padding: '24px'
        }}>
          <span style={{ fontSize: '48px' }}>⚠️</span>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '600',
            color: '#1f2937',
            margin: 0
          }}>
            Error Loading Editor
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            margin: 0
          }}>
            {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6';
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <EditorThemeProvider storeName={storeName} initialTheme={initialTheme}>
      <EditorContent storeName={storeName} />
    </EditorThemeProvider>
  );
}