'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useEditorTheme } from '../context/EditorThemeProvider';

interface PreviewFrameProps {
  selectedPage: string;
  storeName: string;
}

type DeviceType = 'mobile' | 'tablet' | 'desktop';

interface DeviceConfig {
  width: string;
  height: string;
  label: string;
  icon: string;
}

const deviceConfigs: Record<DeviceType, DeviceConfig> = {
  mobile: {
    width: '375px',
    height: '667px',
    label: 'Mobile',
    icon: '📱'
  },
  tablet: {
    width: '768px',
    height: '1024px',
    label: 'Tablet',
    icon: '📱'
  },
  desktop: {
    width: '1200px',
    height: '800px',
    label: 'Desktop',
    icon: '💻'
  }
};

export default function PreviewFrame({ selectedPage, storeName }: PreviewFrameProps) {
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { theme } = useEditorTheme();

  const getPagePath = (page: string) => {
    const paths: Record<string, string> = {
      home: '',
      about: '/about',
      shop: '/shop',
      cart: '/cart',
      categories: '/categories'
    };
    return paths[page] || '';
  };

  const previewUrl = `/${storeName}/preview${getPagePath(selectedPage)}`;

  // Handle iframe load events
  const handleIframeLoad = () => {
    setIsLoading(false);
    setError(null);
    
    // Inject theme and disable interactions into iframe
    if (iframeRef.current?.contentWindow) {
      try {
        const iframe = iframeRef.current;
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        
        if (iframeDoc) {
          // Inject CSS to disable clicks but allow scrolling
          const style = iframeDoc.createElement('style');
          style.textContent = `
            /* Disable pointer events on interactive elements but allow scrolling */
            button, a, input, select, textarea, [onclick], [role="button"] {
              pointer-events: none !important;
            }
            
            /* Ensure body and html can still scroll */
            html, body {
              pointer-events: auto !important;
              overflow: auto !important;
            }
            
            /* Prevent text selection */
            * {
              user-select: none !important;
              -webkit-user-select: none !important;
              -moz-user-select: none !important;
              -ms-user-select: none !important;
            }
          `;
          iframeDoc.head.appendChild(style);
          
          // Send theme data to iframe
          iframe.contentWindow?.postMessage({
            type: 'THEME_UPDATE',
            theme: theme
          }, '*');
        }
      } catch (err) {
        console.warn('Could not inject theme into iframe:', err);
      }
    }
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setError('Failed to load preview');
  };

  // Update theme in iframe when theme changes
  useEffect(() => {
    if (iframeRef.current?.contentWindow && !isLoading) {
      try {
        iframeRef.current.contentWindow.postMessage({
          type: 'THEME_UPDATE',
          theme: theme
        }, '*');
      } catch (err) {
        console.warn('Could not update theme in iframe:', err);
      }
    }
  }, [theme, isLoading]);

  // Reload iframe when page changes
  useEffect(() => {
    setIsLoading(true);
    setError(null);
  }, [selectedPage]);

  const currentDevice = deviceConfigs[selectedDevice];

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f9fafb',
      overflow: 'hidden'
    }}>
      {/* Device Selector */}
      <div style={{
        padding: '16px 24px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#374151',
          marginRight: '8px'
        }}>
          Device:
        </span>
        
        {Object.entries(deviceConfigs).map(([device, config]) => (
          <button
            key={device}
            onClick={() => setSelectedDevice(device as DeviceType)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: selectedDevice === device ? '#3b82f6' : '#f3f4f6',
              color: selectedDevice === device ? '#ffffff' : '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (selectedDevice !== device) {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }
            }}
            onMouseLeave={(e) => {
              if (selectedDevice !== device) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }
            }}
          >
            <span>{config.icon}</span>
            <span>{config.label}</span>
          </button>
        ))}
        
        <div style={{
          marginLeft: 'auto',
          fontSize: '12px',
          color: '#6b7280'
        }}>
          {currentDevice.width} × {currentDevice.height}
        </div>
      </div>

      {/* Preview Container */}
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
        overflow: 'auto'
      }}>
        <div style={{
          position: 'relative',
          width: currentDevice.width,
          height: currentDevice.height,
          maxWidth: '100%',
          maxHeight: '100%',
          backgroundColor: '#ffffff',
          borderRadius: selectedDevice === 'mobile' ? '24px' : '8px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
          overflow: 'hidden',
          border: selectedDevice === 'mobile' ? '8px solid #1f2937' : '1px solid #d1d5db'
        }}>
          {/* Loading Overlay */}
          {isLoading && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  border: '3px solid #e5e7eb',
                  borderTop: '3px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <span style={{
                  fontSize: '14px',
                  color: '#6b7280'
                }}>
                  Loading preview...
                </span>
              </div>
            </div>
          )}

          {/* Error Overlay */}
          {error && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '24px' }}>⚠️</span>
                <span style={{
                  fontSize: '14px',
                  color: '#ef4444',
                  fontWeight: '500'
                }}>
                  {error}
                </span>
                <button
                  onClick={() => {
                    setError(null);
                    setIsLoading(true);
                    if (iframeRef.current) {
                      iframeRef.current.src = iframeRef.current.src;
                    }
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#3b82f6',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {/* Iframe */}
          <iframe
            ref={iframeRef}
            src={previewUrl}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              borderRadius: 'inherit',
              overflow: 'auto',
              pointerEvents: 'auto'
            }}
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            title={`Preview of ${selectedPage} page`}
          />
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