import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_change_this';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  
  // Define protected routes
  const protectedRoutes = ['/dashboard', '/inventory', '/analytics', '/profile', '/tables', '/forms', '/charts', '/calendar', '/alerts'];
  const isProtectedRoute = request.nextUrl.pathname === '/' || protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route));
  
  // If accessing a protected route without a valid token, redirect to sign-in
  if (isProtectedRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/sign-in', request.url));
    }
    
    try {
      jwt.verify(token, JWT_SECRET);
    } catch (error) {
      // Token invalid, redirect to sign-in
      return NextResponse.redirect(new URL('/auth/sign-in', request.url));
    }
  }
  
  // If accessing auth pages while authenticated, redirect to dashboard
  if (request.nextUrl.pathname.startsWith('/auth') && token) {
    try {
      jwt.verify(token, JWT_SECRET);
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } catch (error) {
      // Token invalid, allow access to auth pages
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};