'use client';

import { useEffect, useState } from 'react';

interface Store {
  id: number;
  name: string;
  domain: string;
  description?: string;
}

interface AdminPaymentsProps {
  storeId: number;
  store: Store;
}

export default function AdminPayments({ storeId }: AdminPaymentsProps) {
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [managing, setManaging] = useState(false);
  const [connected, setConnected] = useState(false);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [detailsSubmitted, setDetailsSubmitted] = useState<boolean>(false);
  const [chargesEnabled, setChargesEnabled] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchStatus() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stores/${storeId}/payments/stripe/status`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load status');
      setConnected(Boolean(data.connected));
      setAccountId(data.stripe_account_id || null);
      setDetailsSubmitted(Boolean(data.details_submitted));
      setChargesEnabled(Boolean(data.charges_enabled));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStatus();
    
  }, [storeId]);

  async function handleConnect() {
    setConnecting(true);
    setError(null);
    try {
      const res = await fetch(`/api/stores/${storeId}/payments/stripe/connect`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to initiate Stripe onboarding');
      if (data.onboarding_url) {
        window.location.href = data.onboarding_url;
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setConnecting(false);
    }
  }

  async function handleManage() {
    setManaging(true);
    setError(null);
    try {
      const res = await fetch(`/api/stores/${storeId}/payments/stripe/login-link`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to get Stripe link');
      if (data.url) {
        window.open(data.url, '_blank');
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setManaging(false);
    }
  }

  const showIncomplete = connected && (!detailsSubmitted || !chargesEnabled);

  return (
    <div className="space-y-6">
      {storeId}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Methods</h1>
          <p className="text-gray-600">Configure payment processing for your store</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border p-6">
        {loading ? (
          <div className="text-gray-600">Loading payment status...</div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Stripe Connect (Express)</h3>
                <p className="text-gray-600 text-sm">
                  {connected ? 'Your store is connected to Stripe.' : 'Connect your store to Stripe to accept payments.'}
                </p>
                {accountId && (
                  <p className="text-gray-500 text-xs mt-1">Account: {accountId}</p>
                )}
                {showIncomplete && (
                  <p className="text-red-600 text-sm mt-2">Onboarding not completed. Click "Connect with Stripe" to resume onboarding.</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                {connected && !showIncomplete ? (
                  <button
                    onClick={handleManage}
                    disabled={managing}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors disabled:opacity-50"
                  >
                    {managing ? 'Opening…' : 'Manage in Stripe'}
                  </button>
                ) : (
                  <button
                    onClick={handleConnect}
                    disabled={connecting}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {connecting ? 'Connecting…' : 'Connect with Stripe'}
                  </button>
                )}
              </div>
            </div>
            {error && <div className="text-red-600 text-sm">{error}</div>}
          </div>
        )}
      </div>
    </div>
  );
}