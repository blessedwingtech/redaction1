import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

// Le nom de la fonction passe de "middleware" à "proxy"
export default withAuth(
  function proxy(req) {  // ← Changement ici
    const token = req.nextauth.token
    const isAdmin = token?.role === 'ADMIN'
    const path = req.nextUrl.pathname

    if (path.startsWith('/admin') && !isAdmin) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    }
  }
)

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/api/articles/:path*']
}