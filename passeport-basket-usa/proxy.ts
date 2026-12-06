import { NextResponse, type NextRequest } from "next/server";
import { selectBrandId } from "@/config/brands";
import { refreshSession } from "@/lib/supabase/proxy";

const BRAND_HEADER = "x-brand";
const PROTECTED_PREFIXES = ["/app", "/admin"];

/**
 * 1. Détermine la marque (variable BRAND, sinon domaine) et la transmet à l'application
 *    via l'en-tête de requête `x-brand`.
 * 2. Rafraîchit la session Supabase.
 * 3. Redirige vers /connexion les visiteurs non connectés qui demandent /app ou /admin
 *    (le contrôle du rôle admin/expert est refait côté serveur dans /admin).
 */
export async function proxy(request: NextRequest) {
  const brandId = selectBrandId({
    envBrand: process.env.BRAND,
    host: request.headers.get("host"),
    defaultBrand: process.env.DEFAULT_BRAND,
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(BRAND_HEADER, brandId);
  const makeResponse = () => NextResponse.next({ request: { headers: requestHeaders } });

  const { pathname, search } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  const { response, userId } = await refreshSession(request, makeResponse);

  if (isProtected && !userId) {
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    url.search = `?suivant=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    // Tout sauf les fichiers statiques et les images optimisées.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?|txt|xml)$).*)",
  ],
};
