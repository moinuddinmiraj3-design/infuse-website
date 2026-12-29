// Product images are 4:5 everywhere (card, shop page, product page). Export at 1600 x 2000 px.
"use client";

import Link from "next/link";
import { bestSaving, formatPrice, hrefOf, priceRange, type Product } from "@/data/products";
import { useCart } from "@/components/cart/CartProvider";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Picture from "@/components/ui/Picture";
import Icon from "@/components/ui/Icon";

const badgeStyle: Record<NonNullable<Product["badge"]>, string> = {
  "Best Seller": "bg-primary text-secondary",
  New: "bg-secondary text-primary",
  Limited: "bg-black text-white",
  "Our Pick": "bg-primary text-secondary",
};

// Teddy-style card: square-cornered image on a sand background, small square badges,
// centred name and price. "boxed" adds a cream frame for use on top of photos.
export default function ProductCard({ product, boxed = false }: { product: Product; boxed?: boolean }) {
  const { add } = useCart();
  const href = hrefOf(product);
  // Trios come with free delivery on the 15 ml size: say so on the card, not only at checkout.
  const freeDelivery = (product.items?.length ?? 0) === 3;

  return (
    <article className={`group flex flex-col ${boxed ? "rounded-xl bg-cream-light p-2.5" : ""}`}>
      <div className={`relative overflow-hidden ${boxed ? "rounded-lg" : "rounded-xl"}`}>
        <Link href={href} aria-label={product.name}>
          {product.image ? (
            // Pre-sized AVIF + WebP files (640px and 1000px wide). The browser picks the best one for the screen.
            <Picture
              src={product.image}
              widths={[640, 1000]}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              alt={product.name}
              className="aspect-[4/5] w-full bg-sand object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <ImagePlaceholder
              label={"Product image\n4:5 · 1600 × 2000 px"}
              className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
        </Link>
        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1 sm:flex-row">
          {product.badge && (
            <span className={`whitespace-nowrap rounded px-1.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-wide ${badgeStyle[product.badge]}`}>
              {product.badge}
            </span>
          )}
          {freeDelivery && (
            <span className="flex items-center gap-1 whitespace-nowrap rounded bg-cream-light px-1.5 py-[3px] text-[10px] font-semibold uppercase leading-none tracking-wide text-primary">
              <Icon name="truck" size={12} />
              Free delivery
            </span>
          )}
          {!product.inStock && (
            <span className="rounded bg-black px-1.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-wide text-white">
              Sold out
            </span>
          )}
        </div>
        {/* Desktop: quick add button slides up on hover */}
        <button
          onClick={() => add(product)}
          disabled={!product.inStock}
          className="absolute inset-x-2.5 bottom-2.5 hidden h-11 translate-y-2 items-center justify-center rounded-full bg-cream-light font-heading text-[15px] font-medium tracking-[-0.03em] text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-primary hover:text-secondary disabled:hidden lg:flex"
        >
          Quick Add
        </button>
        {/* Mobile: round icon button, always visible */}
        <button
          onClick={() => add(product)}
          disabled={!product.inStock}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-cream-light text-black shadow-sm disabled:hidden lg:hidden"
        >
          <Icon name="plus" size={16} />
        </button>
      </div>

      <div className="px-1 pb-1 pt-3 text-center">
        <h3 className="font-sans text-sm font-medium text-black">
          <Link href={href} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        {product.items && <p className="mt-0.5 text-[13px] text-black/60">{product.tagline}</p>}
        <p className="mt-0.5 text-sm text-black">
          {priceRange(product)}
          {product.compareAtPrice ? (
            <span className="ml-1.5 text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
          ) : null}
        </p>
        {product.items && bestSaving(product) > 0 && (
          <p className="mt-1 text-[12px] font-semibold text-primary">
            <span className="whitespace-nowrap">Save up to {formatPrice(bestSaving(product))}</span>
            {freeDelivery && <span className="whitespace-nowrap"> + free delivery</span>}
          </p>
        )}
      </div>
    </article>
  );
}
