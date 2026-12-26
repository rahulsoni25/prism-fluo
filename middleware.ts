/**
 * middleware.ts
 *
 * Edge middleware — runs before every request. Redirects unauthenticated
 * users to /login for app routes, and returns 401 JSON for unprotected
 * API routes that need a session.
 *
 * Whitelisted paths (no auth required):
 *   /login                — the login page itself
 *   /api/auth/*           — login/logout/me/providers/oauth callbacks
 *   /api/health           — used by Railway healthcheck
 *   /api/version          — used for deploy verification
 *   /_next/*              — Next.js static assets
 *   /favicon.ico, *.png   — static
 *   /robots.txt, /sitemap.xml, /llms.txt — read by search engines and AI tools
 */

import { NextRequest, NextResponse } from 'next/server';
import { INDEXED_PATHS } from '@/lib/public-paths';
import { verifySession, SESSION_COOKIE_NAME } from '@/lib/auth/session';

const PUBLIC_PATHS = [
  ...INDEXED_PATHS, // landing page, privacy notice, guides
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
];
const PUBLIC_API_PREFIXES = [
  '/api/auth/',
  '/api/health',
  '/api/keepalive', // hourly Vercel cron; runs SELECT 1 only
  '/api/version',
  '/api/pilot',     // public landing-page pilot form (honeypot + rate limit inside)
  '/api/debug-db',
  '/api/migrate',   // one-shot idempotent DDL — safe to expose, no data leak
];
// Crawlers never sign in. Gated, these files redirect to the login page.
const CRAWLER_FILES = ['/robots.txt', '/sitemap.xml', '/llms.txt'];
// Static assets — never gate
function isStatic(pathname: string): boolean {
  return (
    pathname.startsWith('/_next/')   ||
    pathname.startsWith('/static/')  ||
    pathname === '/favicon.ico'      ||
    /\.(png|jpe?g|gif|svg|ico|webp|woff2?|ttf|eot|map)$/i.test(pathname)
  );
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (isStatic(pathname)) return NextResponse.next();
  if (CRAWLER_FILES.includes(pathname)) return NextResponse.next();
  // Client share links carry their own secret; lib/share.ts checks it.
  if (/^\/share\/[^/]+$/.test(pathname)) return NextResponse.next();
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();
  if (PUBLIC_API_PREFIXES.some(p => pathname.startsWith(p))) return NextResponse.next();

  // Read + verify the session cookie
  const token   = req.cookies.get(SESSION_COOKIE_NAME)?.value ?? null;
  const session = await verifySession(token);

  if (session) return NextResponse.next();

  // Unauthenticated. API routes get 401 JSON; pages redirect to /login.
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.searchParams.set('next', pathname);
  return NextResponse.redirect(url);
}

// Run on every path EXCEPT the static and image asset prefixes.
// This matcher is the cheap fast-path; isStatic() above catches edge cases.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
