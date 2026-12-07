import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, verifySession } from '@/lib/session'

/**
 * 1) Admin: prva linija zaštite (svaka stranica/akcija dodatno provjerava korisnika u bazi).
 * 2) Javna stranica: njemački živi na korijenu (/faq), interno se prepisuje na /de/faq;
 *    bosanski je pod /bs/... . Direktan /de/... se trajno preusmjerava na adresu bez prefiksa,
 *    da ne bi postojale dvije adrese za isti sadržaj.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (pathname === '/admin/prijava') return NextResponse.next()
    const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value)
    if (!ok) {
      if (pathname.startsWith('/api/')) return new NextResponse('Unauthorized', { status: 401 })
      const url = req.nextUrl.clone()
      url.pathname = '/admin/prijava'
      url.search = pathname !== '/admin' ? `?next=${encodeURIComponent(pathname)}` : ''
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  if (pathname === '/bs' || pathname.startsWith('/bs/')) return NextResponse.next()

  // Generisana OG slika njemačke verzije živi na /de/opengraph-image.
  if (pathname.startsWith('/de/opengraph-image')) return NextResponse.next()

  if (pathname === '/de' || pathname.startsWith('/de/')) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 308)
  }

  const url = req.nextUrl.clone()
  url.pathname = `/de${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Sve osim API-ja (osim /api/admin), Next internih datoteka, datoteka s ekstenzijom i metadata ruta.
  matcher: ['/admin/:path*', '/api/admin/:path*', '/((?!api|_next|admin|sitemap\\.xml|robots\\.txt|.*\\..*).*)'],
}
