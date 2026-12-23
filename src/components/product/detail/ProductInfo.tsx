"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, type Product } from "@/data/products";
import { productPage } from "@/content/product";
import { useCart } from "@/components/cart/CartProvider";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

const audience = { men: { label: "For Him", href: "/shop/men" }, women: { label: "For Her", href: "/shop/women" } };

// **text** in a blurb is shown bold in the brand colour.
const marked = (t: string) =>
  t.split("**").map((part, n) =>
    n % 2 ? (
      <strong key={n} className="font-semibold text-primary">
        {part}
      </strong>
    ) : (
      part
    ),
  );

// Right column of the product page: name, price, size, quantity and buttons.
export default function ProductInfo({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(0);
  const sizes = product.sizes ?? [];
  const price = sizes.length ? sizes[size].price : product.price;
  const priced = sizes.map((x) => x.price).filter((x): x is number => x !== null);
  // One price, or a "from – to" range across sizes, like "৳ 600 – ৳ 1,190".
  const priceLabel =
    priced.length > 1 && Math.min(...priced) !== Math.max(...priced)
      ? `${formatPrice(Math.min(...priced))} – ${formatPrice(Math.max(...priced))}`
      : formatPrice(price);
  const ph = productPage.placeholders;
  const dot = (l: string[]) => l.join(" • ");
  // Quick facts near the buy buttons, so shoppers know what they are ordering. Full details sit in the section below.
  const facts: [string, string][] = [
    ["Notes", product.noteList ? dot(product.noteList) : ph.notes],
    ["Lasts", product.performance?.longevity ?? ph.longevity],
    ["Projection", product.performance?.projection ?? ph.projection],
    ["Best for", product.profile ? dot(product.bestFor) : ph.bestFor],
  ];
  const a = audience[product.for];

  return (
    <div>
      <nav aria-label="Breadcrumb" className="text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <Link href={a.href} className="hover:text-primary">{a.label}</Link>
      </nav>

      {product.badge && (
        <span className="mt-5 inline-block rounded bg-primary px-2 py-1 text-[11px] font-semibold uppercase leading-none tracking-wide text-secondary">
          {product.badge}
        </span>
      )}
      <h1 className="display mt-3 text-[2.5rem] leading-[1.02] sm:text-[52px]">{product.name}</h1>
      <p className="mt-2 text-[13px] font-medium uppercase tracking-wide text-primary">Perfume oil</p>
      <p className="mt-4 text-2xl font-semibold">{priceLabel}</p>

      <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-black/75">{marked(product.blurb ?? product.tagline)}</p>

      <dl className="mt-6 grid max-w-lg grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 border-y border-line py-5 text-[14px] leading-snug">
        {facts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="font-semibold text-black/85">{label}</dt>
            <dd className="text-black/70">{value}</dd>
          </div>
        ))}
      </dl>

      {sizes.length > 0 && (
        <fieldset className="mt-7">
          <legend className="text-sm font-semibold">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s, n) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setSize(n)}
                aria-pressed={n === size}
                className={`h-11 rounded-full border px-5 text-sm font-medium transition-colors ${n === size ? "border-primary bg-primary text-secondary" : "border-line hover:border-black"}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-7 flex gap-3">
        <div className="flex h-12 items-center rounded-full border border-line">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-12 w-11 items-center justify-center">
            <Icon name="minus" size={16} />
          </button>
          <span className="w-6 text-center text-[15px] font-medium" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="flex h-12 w-11 items-center justify-center">
            <Icon name="plus" size={16} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => add(product, qty, sizes[size]?.label)}
          disabled={!product.inStock}
          className={buttonClass("primary", "flex-1 disabled:opacity-50")}
        >
          {product.inStock ? "Add to Cart" : "Sold Out"}
        </button>
      </div>
      <a
        href={whatsappLink(`Hi Infuse! I'd like to order ${product.name}${sizes.length ? ` (${sizes[size].label})` : ""}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass("outline", "mt-3 w-full gap-2")}
      >
        <Icon name="whatsapp" size={18} />
        Order on WhatsApp
      </a>

      <ul className="mt-6 flex flex-col gap-2.5 text-sm text-black/80 sm:flex-row sm:gap-6">
        {productPage.trust.map((t) => (
          <li key={t.text} className="flex items-center gap-2">
            <Icon name={t.icon} size={18} className="text-primary" />
            {t.text}
          </li>
        ))}
      </ul>

    </div>
  );
}
