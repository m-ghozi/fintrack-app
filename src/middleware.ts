import NextAuth from 'next-auth'
import { authConfig } from './auth.config'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const { auth } = NextAuth(authConfig)

/**
 * Route yang boleh diakses tanpa login.
 */
const PUBLIC_ROUTES = ['/login', '/register']

/**
 * Prefix route yang selalu boleh diakses (aset statis, API auth, dsb).
 */
const PUBLIC_PREFIXES = [
  '/api/auth',          // NextAuth handler
  '/_next',             // Next.js internal
  '/favicon.ico',
  '/icons',
  '/images',
]

function isPublic(pathname: string): boolean {
  if (PUBLIC_ROUTES.includes(pathname)) return true
  return PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))
}

export default auth((req: NextRequest & { auth: any }) => {
  const { pathname } = req.nextUrl
  const isLoggedIn  = !!req.auth

  // Biarkan semua route publik lewat
  if (isPublic(pathname)) {
    // Kalau sudah login tapi buka /login atau /register → redirect ke dashboard
    if (isLoggedIn && PUBLIC_ROUTES.includes(pathname)) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
    return NextResponse.next()
  }

  // Belum login → redirect ke /login, simpan URL asal sebagai callbackUrl
  if (!isLoggedIn) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Sudah login & route bukan publik → lanjutkan
  return NextResponse.next()
})

/**
 * Matcher: jalankan middleware di semua route KECUALI aset statis.
 * Pattern ini mencegah middleware dijalankan untuk file .js, .css, gambar, dsb.
 */
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons/|images/).*)',
  ],
}