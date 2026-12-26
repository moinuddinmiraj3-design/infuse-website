import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/data/products";

const known = new Set(products.map((p) => p.slug));

// A product address that doesn't exist (a typo or an old link) gets the branded
// "page not found" page with a real 404 status, so search engines don't index it.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !known.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/products/:slug",
};
