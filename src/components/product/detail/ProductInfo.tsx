"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatPrice, hasFreeDelivery, itemsOf, trioOffer, type Product } from "@/data/products";
import { productPage } from "@/content/product";
import { useCart } from "@/components/cart/CartProvider";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Picture from "@/components/ui/Picture";
import TrioBuilder from "@/components/product/TrioBuilder";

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
  // No size is chosen when the page opens: the heading shows the price range, and Add to Cart
  // asks for a size first. Once a size is tapped, its own price shows everywhere.
  const [size, setSize] = useState<number | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const sizeRef = useRef<HTMLFieldSetElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  const [trioOpen, setTrioOpen] = useState(false);
  // Show the bottom buy bar whenever the main buttons are off screen (above or below).
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const sizes = product.sizes ?? [];
  const chosen = size === null ? undefined : sizes[size];
  const price = sizes.length ? (chosen?.price ?? null) : product.price;
  const priced = sizes.map((x) => x.price).filter((x): x is number => x !== null);
  // One price, or a "from – to" range across sizes, like "৳ 600 – ৳ 1,190".
  const priceLabel =
    sizes.length && !chosen
      ? priced.length > 1 && Math.min(...priced) !== Math.max(...priced)
        ? `${formatPrice(Math.min(...priced))} – ${formatPrice(Math.max(...priced))}`
        : formatPrice(priced[0] ?? null)
      : formatPrice(price);
  const ph = productPage.placeholders;
  const dot = (l: string[]) => l.join(" • ");
  // Quick facts near the buy buttons, so shoppers know what they are ordering. Full details sit in the section below.
  const inside = itemsOf(product);
  const factsOf = (x: Product): [string, string][] => [
    ["Lasting", x.performance?.longevity ?? ph.longevity],
    ["Projection", x.performance?.projection ?? ph.projection],
    ["Notes", x.noteList ? dot(x.noteList) : ph.notes],
    ["Best for", x.profile ? dot(x.bestFor) : ph.bestFor],
  ];
  const factList = (x: Product, cls: string) => (
    <dl className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5 text-[14px] leading-snug ${cls}`}>
      {factsOf(x).map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="flex justify-between gap-1 font-semibold text-black/85">{label}<span aria-hidden>:</span></dt>
          <dd className="text-black/70">{value}</dd>
        </div>
      ))}
    </dl>
  );
  const a = product.items ? { label: "Combos", href: "/shop/combos" } : audience[product.for];

  const waHref = whatsappLink(`Hi Infuse! I'd like to order ${product.name}${chosen ? ` (${chosen.label})` : ""}.`);
  const addToCart = () => {
    if (sizes.length && !chosen) {
      setNeedSize(true);
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add(product, qty, chosen?.label);
  };

  return (
    <div className="max-w-[600px]">
      <div className="flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-[13px] text-black/60">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href={a.href} className="hover:text-primary">{a.label}</Link>
        </nav>
        {product.badge && (
          <span className="rounded bg-primary px-2 py-1 text-[11px] font-semibold uppercase leading-none tracking-wide text-secondary">
            {product.badge}
          </span>
        )}
      </div>

      <h1 className="display mt-3 text-[2rem] leading-[1.05] sm:text-[40px]">{product.items ? product.name : `${product.name} Perfume Oil`}</h1>

      <p aria-live="polite" className="mt-2 flex flex-wrap items-baseline gap-x-2.5 text-[22px] font-semibold">
        {priceLabel}
        {chosen?.regular && chosen.price !== null && chosen.regular > chosen.price && (
          <>
            <span className="text-[16px] font-medium text-black/45 line-through">{formatPrice(chosen.regular)}</span>
            <span className="rounded bg-primary px-2 py-1 text-[12px] font-semibold leading-none text-secondary">Save {formatPrice(chosen.regular - chosen.price)}</span>
          </>
        )}
        {chosen && hasFreeDelivery(product, chosen.label) && (
          <span className="rounded border border-primary px-2 py-[3px] text-[12px] font-semibold leading-none text-primary">
            {trioOffer.freeDelivery === "all" ? "Free delivery" : "Free delivery in Dhaka Metro"}
          </span>
        )}
      </p>

      {product.items ? (
        // A combo: the perfumes side by side in one compact table (name, lasting, projection, notes,
        // best for), so both scents are clear and Add to Cart still sits on the first screen.
        // The full write-up of each perfume is in the details rows further down the page.
        <>
          <p className="mt-3 text-[15px] leading-relaxed text-black/75">
            {product.blurb ? marked(product.blurb) : `${inside.length} perfume oils in one order: ${product.tagline}.`}
            {inside.length === 3 && (
              <>
                {" "}
                <Link href={`/combos/${trioOffer.slug}`} className="font-medium text-primary underline underline-offset-2">Or pick your own 3</Link>
              </>
            )}
          </p>
          <div
            className="mt-4 grid gap-x-4 gap-y-2 border-y border-line py-[15px] text-[13px] leading-snug sm:text-[14px]"
            style={{ gridTemplateColumns: `auto repeat(${inside.length}, minmax(0, 1fr))` }}
          >
            <span />
            {inside.map((x) => (
              <Link key={x.slug} href={`/products/${x.slug}`} className="font-heading text-[15px] font-medium tracking-[-0.02em] hover:text-primary sm:text-[16px]">
                {x.name}
              </Link>
            ))}
            {(
              [
                ["Lasting", (x: Product) => x.performance?.longevity ?? ph.longevity],
                ["Projection", (x: Product) => x.performance?.projection ?? ph.projection],
                ["Notes", (x: Product) => (x.noteList ? x.noteList.slice(0, 3).join(" • ") : ph.notes)],
                ["Best for", (x: Product) => (x.profile ? x.bestFor.slice(0, 2).join(" • ") : ph.bestFor)],
              ] as const
            ).map(([label, get]) => (
              <div key={label} className="contents">
                <span className="font-semibold text-black/85">{label}</span>
                {inside.map((x) => (
                  <span key={x.slug} className="text-black/70">{get(x)}</span>
                ))}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="mt-3 text-[15px] leading-relaxed text-black/75">{marked(product.blurb ?? product.tagline)}</p>
          {factList(product, "mt-4 border-y border-line py-[15px]")}
        </>
      )}

      {sizes.length > 0 && (
        <fieldset ref={sizeRef} className="mt-4 scroll-mt-24">
          <legend className="text-sm font-semibold">{chosen ? <>Size: <span className="font-normal text-black/70">{chosen.label}</span></> : "Choose a size"}</legend>
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {sizes.map((s, n) => {
              const on = n === size;
              // Combos: only the biggest set carries a badge, the same "Best value" as the 15 ml bottle.
              // A combo's wear is the single bottle's days times the bottles in the set (6 ml + 6 ml = 2 × 45 days).
              const single = productPage.sizeNotes[(product.items ? `${s.label.split(" ")[0]} ml` : s.label) as keyof typeof productPage.sizeNotes];
              const note = product.items
                ? { badge: n === sizes.length - 1 ? "Best value" : "", wear: single?.wear && single.wear.replace(/\d+/, (d) => String(Number(d) * inside.length)) }
                : single;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setSize(n);
                    setNeedSize(false);
                  }}
                  aria-pressed={on}
                  className={`relative flex flex-col items-center justify-center rounded-xl border px-2 text-center transition-colors pb-3 pt-4 ${on ? "border-primary bg-primary/[0.06] ring-1 ring-primary" : needSize ? "border-primary/60 hover:border-primary" : "border-line hover:border-black/40"}`}
                >
                  {note?.badge && (
                    <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${on ? "bg-primary text-secondary" : "border border-line bg-cream-light text-black/70"}`}>
                      {note.badge}
                    </span>
                  )}
                  <span className={`block whitespace-nowrap font-semibold leading-none ${s.label.length > 10 ? "text-[13px] sm:text-[15px]" : "text-[15px]"} ${on ? "text-primary" : ""}`}>{s.label}</span>
                  {note?.wear && <span className="mt-1.5 block whitespace-nowrap text-[11px] text-black/60 sm:text-[12px]">{note.wear}</span>}
                </button>
              );
            })}
          </div>
          {needSize && (
            <p role="alert" className="mt-3 text-[13px] font-medium text-primary">Please choose a size to add this to your cart.</p>
          )}
        </fieldset>
      )}

      <div ref={buyRef} className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-3">
        <div className="flex h-14 items-center rounded-full border border-line">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-14 w-11 items-center justify-center">
            <Icon name="minus" size={16} />
          </button>
          <span className="w-6 text-center text-[15px] font-medium" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="flex h-14 w-11 items-center justify-center">
            <Icon name="plus" size={16} />
          </button>
        </div>
        <button
          type="button"
          onClick={addToCart}
          disabled={!product.inStock}
          className={buttonClass("primary", "!h-14 px-5 text-[17px] disabled:opacity-50")}
        >
          {!product.inStock ? "Sold Out" : price !== null ? `Add to Cart · ${formatPrice(price * qty)}` : "Add to Cart"}
        </button>
      </div>

      <p className="mt-3 text-center text-[13px] text-black/60">
        {product.items ? "Questions about this combo?" : productPage.waHelp.lead}{" "}
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-black/80 underline underline-offset-2 hover:text-primary">
          <Icon name="whatsapp" size={13} />
          {productPage.waHelp.link}
        </a>
      </p>

      {/* Single scents: start a trio with this one already in it. */}
      {!product.items && sizes.length === 3 && (() => {
        const n = size ?? 2;
        const price = trioOffer.prices[n]!;
        const save = (sizes[n].price ?? 0) * 3 - price;
        const ml = sizes[n].label.split(" ")[0];
        return (
          <div className="mt-4 rounded-xl border border-line p-4">
            <div className="flex items-center gap-3">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
                {product.image ? (
                  <Picture src={product.image} widths={[640]} sizes="40px" alt="" className="h-12 w-10 rounded-md bg-sand object-cover" />
                ) : (
                  <span className="h-12 w-10 rounded-md bg-sand" />
                )}
                {[0, 1].map((k) => (
                  <span key={k} className="flex h-12 w-10 items-center justify-center rounded-md border border-dashed border-black/25 text-black/35">
                    <Icon name="plus" size={14} />
                  </span>
                ))}
              </div>
              <div className="min-w-0 text-[14px] leading-snug">
                <p className="font-semibold">Make it a Trio <span className="font-normal text-black/55">· 1 of 3</span></p>
                <p className="text-black/70">
                  {size === null ? (
                    <>Add any 2 more scents in the same size and save up to {formatPrice(save)}<span className="font-semibold text-primary"> + free delivery</span>.</>
                  ) : (
                    <>
                      Add 2 more {ml} ml scents: all 3 for {formatPrice(price)}, save {formatPrice(save)}
                      {n === 2 && <span className="font-semibold text-primary"> + free delivery</span>}.
                    </>
                  )}
                </p>
              </div>
            </div>
            <button type="button" onClick={() => setTrioOpen(true)} className={buttonClass("outline", "mt-3 !h-11 w-full text-[15px]")}>
              Build a Trio with {product.name}
            </button>
          </div>
        );
      })()}
      {trioOpen && <TrioBuilder modal initialPicks={[product.slug]} initialSize={size} onClose={() => setTrioOpen(false)} />}

      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-black/80 sm:gap-x-6 xl:flex xl:flex-nowrap xl:justify-between xl:gap-x-3">
        {productPage.trust.map((t) => (
          <li key={t.text} className="flex items-center gap-2 xl:whitespace-nowrap">
            <Icon name={t.icon} size={18} className="shrink-0 text-primary" />
            {t.text}
          </li>
        ))}
      </ul>

      {/* Phones and tablets: whenever the main buttons are off screen, keep a buy bar at the bottom. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream-light/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!showBar}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-tight">{product.name}</p>
            <p className="text-[13px] text-black/60">{chosen ? `${chosen.label} · ${formatPrice(price)}` : priceLabel}</p>
          </div>
          <button type="button" onClick={addToCart} disabled={!product.inStock} tabIndex={showBar ? 0 : -1} className={buttonClass("primary", "shrink-0 px-6 disabled:opacity-50")}>
            {product.inStock ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  );
}
