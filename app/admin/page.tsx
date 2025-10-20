'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AdminSidebar from '../../components/AdminSidebar';
import AdminDashboard from '../../components/admin/AdminDashboard';
import AdminProducts from '../../components/admin/AdminProducts';
import AdminCategories from '../../components/admin/AdminCategories';
import AdminDiscounts from '../../components/admin/AdminDiscounts';
import AdminCustomers from '../../components/admin/AdminCustomers';
import AdminOrders from '../../components/admin/AdminOrders';
import AdminPayments from '../../components/admin/AdminPayments';

interface Store {
  id: number;
  name: string;
  domain: string;
  description?: string;
}

interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

function AdminContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const storeId = searchParams.get('storeid');
  const section = searchParams.get('section') || 'dashboard';
  
  const [store, setStore] = useState<Store | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    if (!storeId) {
      router.push('/dashboard');
      return;
    }

    // Check authentication
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        if (!response.ok) {
          router.push('/login');
          return;
        }
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        router.push('/login');
        return;
      }
    };

    // Fetch store details
    const fetchStore = async () => {
      try {
        const response = await fetch(`/api/stores/${storeId}`);
        if (!response.ok) {
          throw new Error('Store not found');
        }
        const storeData = await response.json();
        setStore(storeData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load store');
      } finally {
        setLoading(false);
      }
    };

    const initializePage = async () => {
      await checkAuth();
      await fetchStore();
    };

    initializePage();
  }, [storeId, router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleSectionChange = (newSection: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('section', newSection);
    router.push(`/admin?${params.toString()}`);
  };

  const handleSidebarCollapseChange = (isCollapsed: boolean) => {
    setSidebarCollapsed(isCollapsed);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Store Not Found</h1>
          <p className="text-gray-600 mb-6">{error || 'The requested store could not be found.'}</p>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (section) {
      case 'dashboard':
        return <AdminDashboard storeId={parseInt(storeId!)} store={store} />;
      case 'products':
        return <AdminProducts storeId={parseInt(storeId!)} store={store} />;
      case 'categories':
        return <AdminCategories storeId={parseInt(storeId!)} store={store} />;
      case 'discounts':
        return <AdminDiscounts storeId={parseInt(storeId!)} store={store} />;
      case 'customers':
        return <AdminCustomers storeId={parseInt(storeId!)} store={store} />;
      case 'orders':
        return <AdminOrders storeId={parseInt(storeId!)} store={store} />;
      case 'payments':
        return <AdminPayments storeId={parseInt(storeId!)} store={store} />;
      default:
        return <AdminDashboard storeId={parseInt(storeId!)} store={store} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex">
        <AdminSidebar 
          store={store}
          currentSection={section}
          onSectionChange={handleSectionChange}
          onCollapseChange={handleSidebarCollapseChange}
        />
        <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          {/* Navigation */}
          <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="px-4 sm:px-6 lg:px-8">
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
                  <span className="text-gray-700 text-sm">
                    Welcome, <span className="font-medium text-indigo-600">{user?.firstName} {user?.lastName}</span>
                  </span>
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
          
          <main>
            <div className="p-8">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="text-lg">Loading...</div></div>}>
      <AdminContent />
    </Suspense>
  );
}