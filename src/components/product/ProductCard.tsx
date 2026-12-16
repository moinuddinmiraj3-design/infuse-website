"use client";

import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import { useCart } from "@/components/cart/CartProvider";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

const moodLabel: Record<Product["mood"], string> = {
  fresh: "Fresh",
  sweet: "Sweet",
  woody: "Woody",
  bold: "Bold",
};

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={href} aria-label={product.name}>
          <ImagePlaceholder
            label="Product image"
            className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-secondary">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold text-white">
            Out of stock
          </span>
        )}
        {/* Desktop: quick add slides up on hover */}
        <button
          onClick={() => add(product)}
          disabled={!product.inStock}
          className="absolute inset-x-3 bottom-3 hidden h-11 translate-y-3 items-center justify-center gap-2 rounded-full bg-cream-light/95 text-sm font-semibold text-primary opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-primary hover:text-secondary disabled:cursor-not-allowed disabled:opacity-60 lg:flex"
        >
          <Icon name="plus" size={16} /> {product.inStock ? "Quick add" : "Sold out"}
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-primary-soft">
          {moodLabel[product.mood]} · {product.for === "men" ? "For him" : "For her"}
        </p>
        <h3 className="mt-1 text-lg leading-tight font-medium text-primary sm:text-xl">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{product.tagline}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-base font-bold text-black">
            {formatPrice(product.price)}
            {product.compareAtPrice ? (
              <span className="ml-2 text-sm font-normal text-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </p>
          {/* Mobile: always-visible add button */}
          <button
            onClick={() => add(product)}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary disabled:opacity-40 lg:hidden"
          >
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
