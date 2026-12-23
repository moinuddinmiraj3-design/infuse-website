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

function Row({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 outline-none focus-visible:underline [&::-webkit-details-marker]:hidden">
        <span className="display text-lg leading-snug">{title}</span>
        <Icon name="plus" size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="pb-6 text-[15px] leading-relaxed text-black/75">{children}</div>
    </details>
  );
}

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li key={t} className="rounded-full border border-line bg-cream-light px-3.5 py-1.5 text-sm text-black/80">
        {t}
      </li>
    ))}
  </ul>
);

// Right column of the product page: name, price, size, quantity, buttons and detail rows.
export default function ProductInfo({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(0);
  const sizes = product.sizes ?? [];
  const price = sizes.length ? sizes[size].price : product.price;
  const ph = productPage.placeholders;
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
      <p className="mt-4 text-2xl font-semibold">{formatPrice(price)}</p>

      <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-black/75">{marked(product.blurb ?? product.tagline)}</p>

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

      <div className="mt-8 border-t border-line">
        <Row title="Fragrance Profile" open>
          {product.profile ?? product.tagline}
        </Row>
        <Row title="Notes">{product.noteList ? <Chips items={product.noteList} /> : ph.notes}</Row>
        <Row title="Performance">
          {product.performance ? (
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[13px] text-black/60">Longevity</dt>
                <dd className="mt-1 font-semibold text-black">{product.performance.longevity}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-black/60">Projection</dt>
                <dd className="mt-1 font-semibold text-black">{product.performance.projection}</dd>
              </div>
            </dl>
          ) : (
            ph.performance
          )}
        </Row>
        <Row title="Best For">{product.profile ? <Chips items={product.bestFor} /> : ph.bestFor}</Row>
        <Row title="How to Apply">{productPage.howToApply}</Row>
        <Row title="Delivery & Payment">{productPage.delivery}</Row>
      </div>
    </div>
  );
}
