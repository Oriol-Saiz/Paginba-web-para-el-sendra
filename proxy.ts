import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

/**
 * Cierra /admin a quien no tenga sesión válida y, al revés, saca del login a
 * quien ya la tenga. La comprobación se repite en cada ruta de API: esto es
 * comodidad de navegación, no la única barrera.
 *
 * `proxy.ts` es el nombre que Next 16 da a lo que antes era `middleware.ts`.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const hasSession = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );

  if (!hasSession && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    // Para volver a donde iba una vez dentro.
    url.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  if (hasSession && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
