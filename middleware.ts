import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define protected routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/create-store',
  '/api/stores'
];

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/login',
  '/signup',
  '/preview',
  '/api/auth/login',
  '/api/auth/signup',
  '/api/auth/logout',
  '/api/auth/me',
  '/api/generate-theme',
  '/api/stores/by-name',
  '/api/webhooks/stripe'
];

// Function to extract subdomain from hostname
function getSubdomain(hostname: string): string | null {
  // Remove www. if present
  const cleanHostname = hostname.replace(/^www\./, '');
  
  // Check if it's the main domain (livewebify.app)
  if (cleanHostname === 'livewebify.app' || cleanHostname === 'localhost:3000' || cleanHostname === 'localhost') {
    return null;
  }
  
  // Extract subdomain
  const parts = cleanHostname.split('.');
  if (parts.length >= 3) {
    // For subdomains like store.livewebify.app
    return parts[0];
  }
  
  return null;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';
  const subdomain = getSubdomain(hostname);
  
  // Handle subdomain routing
  if (subdomain) {
    // If it's a subdomain request, rewrite to the store preview page
    // This allows store.livewebify.app to serve content from /[storename]/preview
    
    // Allow static files and Next.js internal routes

    if (pathname.startsWith('/api/webhooks/stripe')) {
      const sig = request.headers.get('stripe-signature');
      if (!sig) {
        return NextResponse.json(
          { error: 'Missing signature' },
          { status: 400 }
        );
      }
      return NextResponse.next();
    }
    if (pathname.startsWith('/_next') || 
        pathname.startsWith('/favicon') ||
        pathname.includes('.') ||
        pathname.startsWith('/api/')) {
      return NextResponse.next();
    }


   
    try {
      const storeValidationUrl = new URL(`/api/stores/by-name/${subdomain}`, request.url);
      const storeResponse = await fetch(storeValidationUrl.toString(), {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!storeResponse.ok) {
        // Store doesn't exist, redirect to main domain with error
        const redirectUrl = new URL('/', 'https://livewebify.app');
        redirectUrl.searchParams.set('error', 'store-not-found');
        return NextResponse.redirect(redirectUrl);
      }
    } catch (error) {
      console.error('Store validation error:', error);
      // On validation error, redirect to main domain
      const redirectUrl = new URL('/', 'https://livewebify.app');
      redirectUrl.searchParams.set('error', 'validation-failed');
      return NextResponse.redirect(redirectUrl);
    }
    
    // Rewrite subdomain requests to the store preview structure
    let rewritePath;
    if (pathname === '/') {
      // Root subdomain request goes to store home page
      rewritePath = `/${subdomain}/preview`;
    } else {
      // Other paths on subdomain go to corresponding store pages
      rewritePath = `/${subdomain}/preview${pathname}`;
    }
    
    const rewriteUrl = new URL(rewritePath, request.url);
    return NextResponse.rewrite(rewriteUrl);
  }
  
  // Check if the route is public
  const isPublicRoute = publicRoutes.some(route => {
    if (route === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(route);
  });
  
  // Allow public routes and static files
  if (isPublicRoute || 
      pathname.startsWith('/_next') || 
      pathname.startsWith('/favicon') ||
      pathname.includes('.')) {
    return NextResponse.next();
  }
  
  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some(route => {
    return pathname.startsWith(route);
  });
  
  // For protected routes, check authentication
  if (isProtectedRoute) {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      // Redirect to login for page routes
      if (!pathname.startsWith('/api/')) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
      }
      
      // Return 401 for API routes
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Token exists, let the API routes handle verification
    // For page routes, assume token is valid and let server-side verification handle it
    return NextResponse.next();
  }
  
  // For dynamic preview routes like /[storename]/preview
  if (pathname.includes('/preview') && pathname !== '/preview') {
    return NextResponse.next();
  }
  
  // Allow all other routes
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'
  ]
};