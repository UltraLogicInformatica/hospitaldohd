import { NextResponse, type NextRequest } from "next/server";

// Português fica na raiz ("/"); inglês em /en e espanhol em /es.
// Por dentro, "/" é servido pela rota /pt.
const OTHER_LOCALES = ["en", "es"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (OTHER_LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  // /pt aparece só na raiz, sem prefixo
  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/pt${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // ignora arquivos internos do Next e arquivos com extensão (imagens, ícones etc.)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
