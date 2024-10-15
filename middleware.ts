import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const privatePaths = ['/'];
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get('sessionToken')?.value;
  if (pathname === '/' && !sessionToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (pathname.includes('/account') && !sessionToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (pathname.includes('/agent') && !sessionToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (pathname.includes('/sms') && !sessionToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next();
}

export const config = {
  matcher: privatePaths,
}