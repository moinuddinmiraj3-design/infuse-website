import { NextResponse, type NextRequest } from "next/server";
import { combos, products, trioOffer } from "@/data/products";

const known: Record<string, Set<string>> = {
  products: new Set(products.map((p) => p.slug)),
  combos: new Set([...combos.map((p) => p.slug), trioOffer.slug]),
};

// A product or combo address that doesn't exist (a typo or an old link) gets the branded
// "page not found" page with a real 404 status, so search engines don't index it.
export function proxy(request: NextRequest) {
  const [, kind, slug] = request.nextUrl.pathname.split("/");
  if (slug && !known[kind]?.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:slug", "/combos/:slug"],
};
