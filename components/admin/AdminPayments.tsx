'use client';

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

export default function AdminPayments({ storeId, store }: AdminPaymentsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Methods</h1>
          <p className="text-gray-600">Configure payment gateways and methods for your store</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Add Payment Method
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Payment Methods Management</h3>
          <p className="text-gray-600 mb-6">This section will allow you to configure payment processing for your store.</p>
          <div className="text-sm text-gray-500">
            <p>Features coming soon:</p>
            <ul className="mt-2 space-y-1">
              <li>• Configure Square payment gateway</li>
              <li>• Enable Google Pay and Apple Pay</li>
              <li>• Set up credit card processing</li>
              <li>• Manage payment method settings</li>
              <li>• View payment analytics and fees</li>
              <li>• Handle payment disputes and refunds</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}