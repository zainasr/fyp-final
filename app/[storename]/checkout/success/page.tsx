// app/[storename]/checkout/success/page.tsx
'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SuccessPage() {
  const params = useParams();
  const storeName = params.storename as string;
  
  // Get current hostname to determine if we're on localhost or production
  const isLocalhost = typeof window !== 'undefined' && 
    (window.location.hostname === 'localhost' || window.location.hostname === 'localhost:3000');
  
  // Build the store URL
  const storeUrl = isLocalhost 
    ? `/${storeName}/preview` // Local development
    : `/`; // On subdomain, just go to root

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow border p-8 text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Payment successful</h1>
        <p className="text-gray-600 mb-6">Thank you! Your order has been placed. You will receive a confirmation email shortly.</p>
        <Link href={storeUrl} className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-black transition-colors">
          Return to store
        </Link>
      </div>
    </div>
  );
}