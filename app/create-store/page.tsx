'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '../../context/ThemeContext';

function CreateStoreContent() {
  const { theme, setCustomTheme } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editStoreId = searchParams.get('edit');

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };
  
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#007bff');
  const [secondaryColor, setSecondaryColor] = useState('#6c757d');
  const [themeVersion, setThemeVersion] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<any | null>(null);
  const [loadingSteps, setLoadingSteps] = useState([
    { id: 1, text: 'Creating database structure', completed: false, active: false },
    { id: 2, text: 'Generating AI-powered content', completed: false, active: false },
    { id: 3, text: 'Building theme components', completed: false, active: false },
    { id: 4, text: 'Setting up admin dashboard', completed: false, active: false },
    { id: 5, text: 'Publishing your store', completed: false, active: false },
    { id: 6, text: 'Finalizing everything', completed: false, active: false }
  ]);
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

  const simulateLoadingSteps = () => {
    const steps = [...loadingSteps];
    let currentStep = 0;

    const updateStep = () => {
      if (currentStep < steps.length) {
        // Mark current step as active
        steps[currentStep].active = true;
        setLoadingSteps([...steps]);

        // Complete the step after a delay
        setTimeout(() => {
          steps[currentStep].completed = true;
          steps[currentStep].active = false;
          setLoadingSteps([...steps]);
          currentStep++;
          
          if (currentStep < steps.length) {
            setTimeout(updateStep, 500); // Delay before next step
          }
        }, Math.random() * 2000 + 1000); // Random delay between 1-3 seconds
      }
    };

    updateStep();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!storeName.trim()) {
      setError('Please provide a store name');
      return;
    }
    
    setLoading(true);
    setError(null);
    setGenerated(null);
    
    // Reset loading steps
    const resetSteps = loadingSteps.map(step => ({ ...step, completed: false, active: false }));
    setLoadingSteps(resetSteps);
    
    // Start the loading animation
    simulateLoadingSteps();
    
    try {
      // Generate theme
      const themeRes = await fetch('/api/generate-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeName, description, primaryColor, secondaryColor, themeVersion })
      });
      const themeData = await themeRes.json();
      if (!themeRes.ok) {
        throw new Error(themeData?.error || 'Failed to generate theme');
      }
      
      setGenerated(themeData.theme);
      
      // Automatically save store to database
      const url = isEditing ? `/api/stores/${editStoreId}` : '/api/stores';
      const method = isEditing ? 'PUT' : 'POST';
      
      const storeRes = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: storeName.trim().toLowerCase().replace(/[^a-z0-9]/g, '-'),
          description: description.trim(),
          theme: themeData.theme,
          themeVersion: themeVersion
        })
      });

      const storeData = await storeRes.json();

      if (storeRes.ok) {
        // Wait for all loading steps to complete before showing success
        setTimeout(() => {
          setLoading(false);
          setGenerated(themeData.theme);
          
          // Show success message for 3 seconds then redirect
          setTimeout(() => {
            router.push('/dashboard');
          }, 1000);
        }, loadingSteps.length * 1500 + 2000); // Wait for all steps plus buffer
      } else {
        setError(storeData.error || `Failed to ${isEditing ? 'update' : 'create'} store`);
      }
    } catch (err: any) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setLoading(false);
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
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mb-4">
                <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {isEditing ? 'Updating Your Store' : 'Creating Your Store'}
              </h3>
              <p className="text-gray-600">
                Please wait while we set up everything for you...
              </p>
            </div>
            
            <div className="space-y-4">
              {loadingSteps.map((step, index) => (
                <div key={step.id} className="flex items-center space-x-3">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    step.completed 
                      ? 'bg-green-500' 
                      : step.active 
                        ? 'bg-indigo-500' 
                        : 'bg-gray-200'
                  }`}>
                    {step.completed ? (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : step.active ? (
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    ) : (
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    )}
                  </div>
                  <span className={`text-sm font-medium transition-colors duration-300 ${
                    step.completed 
                      ? 'text-green-600' 
                      : step.active 
                        ? 'text-indigo-600' 
                        : 'text-gray-500'
                  }`}>
                    {step.text}
                  </span>
                  {step.active && (
                    <div className="flex-1 flex justify-end">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-6 bg-gray-50 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-600">
                  This process usually takes 2-3 minutes. Please don't close this window.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="Live Webify Logo"
                  width={40}
                  height={40}
                  className="mr-3"
                />
                <span className="text-2xl font-bold text-indigo-600">Live Webify</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <span className="text-gray-700 text-sm font-medium">
                  Welcome, {user.firstName} {user.lastName}
                </span>
              )}
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="min-h-screen py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Header Section */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">
                  {isEditing ? 'Transform Your Store' : 'Create Your Dream Store'}
                </h1>
                <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
                  {isEditing ? 'Update your store with a fresh new look and feel' : 'Build a stunning online presence with our AI-powered theme generator'}
                </p>
              </div>

              {/* Form Section */}
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Dashboard
                  </button>
                </div>
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-3">Store Details</h2>
                  <p className="text-gray-600">Provide basic info and color preferences. We'll ask Gemini to tailor the theme.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Store Name</label>
                    <input 
                      value={storeName} 
                      onChange={(e) => setStoreName(e.target.value)} 
                      required 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-gray-900"
                      placeholder="Enter your store name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Description</label>
                    <textarea 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)} 
                      required 
                      rows={4} 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-gray-900 resize-none"
                      placeholder="Describe your store and what makes it unique"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Theme Selection</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div 
                        onClick={() => setThemeVersion(1)}
                        className={`cursor-pointer border-2 rounded-xl p-4 transition-all duration-200 ${
                          themeVersion === 1 
                            ? 'border-indigo-600 bg-indigo-50' 
                            : 'border-gray-300 bg-white hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-md font-semibold text-gray-900">Theme 1 - Classic</h4>
                          {themeVersion === 1 && (
                            <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">Modern and versatile theme with customizable components</p>
                      </div>
                      <div 
                        onClick={() => setThemeVersion(2)}
                        className={`cursor-pointer border-2 rounded-xl p-4 transition-all duration-200 ${
                          themeVersion === 2 
                            ? 'border-indigo-600 bg-indigo-50' 
                            : 'border-gray-300 bg-white hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-md font-semibold text-gray-900">Theme 2 - Luxury</h4>
                          {themeVersion === 2 && (
                            <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">Elegant luxury design with premium styling and layouts</p>
                      </div>
                      <div 
                        onClick={() => setThemeVersion(4)}
                        className={`cursor-pointer border-2 rounded-xl p-4 transition-all duration-200 ${
                          themeVersion === 4 
                            ? 'border-indigo-600 bg-indigo-50' 
                            : 'border-gray-300 bg-white hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-md font-semibold text-gray-900">Theme 4 - Premium</h4>
                          {themeVersion === 4 && (
                            <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">Advanced premium theme with sophisticated design and animations</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Color Scheme</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Primary Color</label>
                        <div className="relative">
                           <input 
                             type="color" 
                             value={primaryColor} 
                             onChange={(e) => setPrimaryColor(e.target.value)} 
                             className="w-full h-12 border border-gray-300 rounded-xl cursor-pointer"
                             title="Select primary color"
                             aria-label="Primary color picker"
                           />
                          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <span className="text-sm text-gray-500 font-mono">{primaryColor}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Secondary Color</label>
                        <div className="relative">
                           <input 
                             type="color" 
                             value={secondaryColor} 
                             onChange={(e) => setSecondaryColor(e.target.value)} 
                             className="w-full h-12 border border-gray-300 rounded-xl cursor-pointer"
                             title="Select secondary color"
                             aria-label="Secondary color picker"
                           />
                          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <span className="text-sm text-gray-500 font-mono">{secondaryColor}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {isEditing ? 'Updating Store...' : 'Creating Store...'}
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        {isEditing ? 'Update Store' : 'Create Store'}
                      </>
                    )}
                  </button>
                </form>
                
                {error && (
                  <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center">
                    <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                )}
                {generated && (
                   <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 text-center">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                       <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <h3 className="text-2xl font-bold text-green-800 mb-2">
                       🎉 Store {isEditing ? 'Updated' : 'Created'} Successfully!
                     </h3>
                     <p className="text-green-700 text-lg mb-4">
                       Your store theme has been generated and saved.
                     </p>
                     <div className="flex items-center justify-center space-x-2 text-green-600">
                       <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       <span className="font-medium">Redirecting to dashboard...</span>
                     </div>
                   </div>
                 )}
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




