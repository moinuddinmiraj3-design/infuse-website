"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { customTrio, formatPrice, products, trioOffer, type Product } from "@/data/products";
import { productPage } from "@/content/product";
import { useCart } from "@/components/cart/CartProvider";
import { buttonClass } from "@/components/ui/Button";
import Picture from "@/components/ui/Picture";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

// The three trio sizes. Regular = three single bottles of that size.
const sizes = (["6 ml", "12 ml", "15 ml"] as const).map((single, n) => {
  const ml = single.split(" ")[0];
  const one = products[0].sizes![n].price!;
  const price = trioOffer.prices[n]!;
  return {
    label: `${ml} + ${ml} + ${ml} ml`,
    price,
    regular: one * 3,
    perBottle: Math.round(price / 3),
    wear: productPage.sizeNotes[single].wear.replace(/\d+/, (d) => String(Number(d) * 3)),
    free: n === 2,
  };
});

const freeText = trioOffer.freeDelivery === "all" ? "Free delivery" : "Free delivery in Dhaka Metro";

// Build-your-own trio: pick one size, then any 3 scents (the same scent can be picked twice).
// Buy box on the right (sticky on desktop), the scents to pick from on the left.
// modal: shown over a product page, opened with that scent (and its chosen size) already in.
export default function TrioBuilder({
  initialPicks = [],
  initialSize = null,
  modal = false,
  onClose,
}: { initialPicks?: string[]; initialSize?: number | null; modal?: boolean; onClose?: () => void } = {}) {
  const { add } = useCart();
  const [size, setSize] = useState<number | null>(initialSize);
  const [picks, setPicks] = useState<string[]>(initialPicks);
  const [hint, setHint] = useState<string | null>(null);
  const sizeRef = useRef<HTMLFieldSetElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Over a product page: lock the page behind and close on Escape.
  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modal, onClose]);

  const chosen = size === null ? null : sizes[size];
  const full = picks.length === 3;
  const pick = (slug: string) => {
    setHint(null);
    setPicks((p) => (p.length < 3 ? [...p, slug] : p));
  };
  const unpick = (n: number) => setPicks((p) => p.filter((_, i) => i !== n));
  const count = (slug: string) => picks.filter((s) => s === slug).length;
  const byslug = (slug: string) => products.find((p) => p.slug === slug)!;

  const addToCart = () => {
    if (!chosen) {
      setHint("size");
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!full) {
      setHint("scents");
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const trio = customTrio(picks);
    if (trio) {
      add(trio, 1, chosen.label);
      setPicks([]);
      onClose?.();
    }
  };
  const cta = !chosen ? "Choose a size" : !full ? `Pick ${3 - picks.length} more scent${3 - picks.length === 1 ? "" : "s"}` : `Add to Cart · ${formatPrice(chosen.price)}`;

  const buyBox = (
    <div className="max-w-[600px]">
      {modal ? (
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/55">Trio Combo · Save up to {formatPrice(sizes[2].regular - sizes[2].price)}</p>
      ) : (
        <nav aria-label="Breadcrumb" className="text-[13px] text-black/60">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop/combos" className="hover:text-primary">Combos</Link>
        </nav>
      )}
      {modal ? (
        <h2 id="trio-title" className="display mt-2 text-[1.75rem] leading-[1.05] sm:text-[34px]">Build Your Trio</h2>
      ) : (
        <h1 className="display mt-3 text-[2rem] leading-[1.05] sm:text-[40px]">Build Your Trio</h1>
      )}
      <p aria-live="polite" className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-2 text-[22px] font-semibold">
        {chosen ? formatPrice(chosen.price) : `${formatPrice(sizes[0].price)} – ${formatPrice(sizes[2].price)}`}
        {chosen && (
          <>
            <span className="text-[16px] font-medium text-black/45 line-through">{formatPrice(chosen.regular)}</span>
            <span className="rounded bg-primary px-2 py-1 text-[12px] font-semibold leading-none text-secondary">Save {formatPrice(chosen.regular - chosen.price)}</span>
            {chosen.free && <span className="rounded border border-primary px-2 py-[3px] text-[12px] font-semibold leading-none text-primary">{freeText}</span>}
          </>
        )}
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-black/75">
        Any 3 of our scents, all in one size, for less than buying them one by one. Mix him and her, fresh and sweet, or take two of your favourite.
      </p>

      <fieldset ref={sizeRef} className="mt-4 scroll-mt-24">
        <legend className="text-sm font-semibold">
          {chosen ? <>Size: <span className="font-normal text-black/70">{chosen.label}</span></> : "1. Choose a size"}
        </legend>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {sizes.map((s, n) => {
            const on = n === size;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setSize(n);
                  setHint(null);
                }}
                aria-pressed={on}
                className={`relative flex flex-col items-center justify-center rounded-xl border px-1.5 pb-3 pt-4 text-center transition-colors ${on ? "border-primary bg-primary/[0.06] ring-1 ring-primary" : hint === "size" ? "border-primary/60 hover:border-primary" : "border-line hover:border-black/40"}`}
              >
                {s.free && (
                  <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${on ? "bg-primary text-secondary" : "border border-line bg-cream-light text-black/70"}`}>
                    Best value
                  </span>
                )}
                <span className={`block whitespace-nowrap text-[13px] font-semibold leading-none sm:text-[15px] ${on ? "text-primary" : ""}`}>{s.label}</span>
                <span className="mt-1.5 block whitespace-nowrap text-[11px] text-black/60 sm:text-[12px]">{s.wear}</span>
                <span className="mt-1 block whitespace-nowrap text-[11px] font-medium text-black/75 sm:text-[12px]">{formatPrice(s.perBottle)} per bottle</span>
              </button>
            );
          })}
        </div>
        {hint === "size" && <p role="alert" className="mt-3 text-[13px] font-medium text-primary">Please choose a size first.</p>}
        {size === 1 && <p className="mt-3 text-[13px] text-black/70">Add {formatPrice(sizes[2].price - sizes[1].price)} more for the 15 ml Trio with {freeText.toLowerCase()}.</p>}
      </fieldset>

      <div className="mt-5">
        <p className="text-sm font-semibold">{full ? "Your 3 scents" : `2. Pick your 3 scents (${picks.length} of 3)`}</p>
        <ul className="mt-3 grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((n) => {
            const slug = picks[n];
            return (
              <li key={n} className={`relative flex h-14 items-center justify-center rounded-xl border px-2 text-center text-[13px] leading-tight sm:text-[14px] ${slug ? "border-primary bg-primary/[0.06] font-medium" : hint === "scents" ? "border-dashed border-primary/60 text-black/45" : "border-dashed border-line text-black/45"}`}>
                {slug ? (
                  <>
                    <span className="line-clamp-2">{byslug(slug).name}</span>
                    <button type="button" onClick={() => unpick(n)} aria-label={`Remove ${byslug(slug).name}`} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-secondary">
                      <Icon name="close" size={12} />
                    </button>
                  </>
                ) : (
                  `Scent ${n + 1}`
                )}
              </li>
            );
          })}
        </ul>
        {hint === "scents" && <p role="alert" className="mt-3 text-[13px] font-medium text-primary">Pick {3 - picks.length} more scent{3 - picks.length === 1 ? "" : "s"} from the list.</p>}
      </div>

      <div ref={buyRef} className="mt-5">
        <button type="button" onClick={addToCart} className={buttonClass("primary", "!h-14 w-full px-5 text-[17px]")}>
          {cta}
        </button>
      </div>

      <ul className={`mt-4 grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-black/80 sm:gap-x-6 xl:flex xl:flex-nowrap xl:justify-between xl:gap-x-3 ${modal ? "hidden" : "grid"}`}>
        {productPage.trust.map((t) => (
          <li key={t.text} className="flex items-center gap-2 xl:whitespace-nowrap">
            <Icon name={t.icon} size={18} className="shrink-0 text-primary" />
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );

  const tile = (p: Product) => {
    const c = count(p.slug);
    return (
      <li key={p.slug}>
        <button
          type="button"
          onClick={() => pick(p.slug)}
          disabled={full}
          aria-label={`Add ${p.name} to your trio`}
          className={`group block w-full text-left disabled:cursor-not-allowed ${full && !c ? "opacity-50" : ""}`}
        >
          <span className={`relative block overflow-hidden rounded-xl ${c ? "ring-2 ring-primary" : ""}`}>
            {p.image ? (
              <Picture src={p.image} widths={[640]} sizes="(min-width: 1024px) 16vw, 33vw" alt="" className="aspect-[4/5] w-full bg-sand object-cover transition-transform duration-700 group-enabled:group-hover:scale-[1.04]" />
            ) : (
              <ImagePlaceholder className="aspect-[4/5] w-full" />
            )}
            <span className={`absolute bottom-2 right-2 flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-[13px] font-semibold shadow-sm ${c ? "bg-primary text-secondary" : "bg-cream-light text-black"}`}>
              {c ? `×${c}` : <Icon name="plus" size={15} />}
            </span>
          </span>
          <span className="mt-2 block text-center text-[13px] font-medium leading-tight sm:text-sm">{p.name}</span>
        </button>
      </li>
    );
  };

  const body = (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] lg:gap-14 xl:gap-20">
        <div className="lg:order-2">
          <div className={`lg:sticky ${modal ? "lg:top-0" : "lg:top-24"}`}>{buyBox}</div>
        </div>
        <div ref={gridRef} className="scroll-mt-24 lg:order-1">
          <p className="font-heading text-[20px] font-medium tracking-[-0.03em] sm:text-[22px]">Tap a scent to add it</p>
          <p className="mt-1 text-[14px] text-black/60">Tap the same scent twice for two bottles of it.</p>
          <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">{products.map(tile)}</ul>
        </div>
      </div>

      {/* Phones and tablets: a buy bar at the bottom while the main button is off screen. */}
      <div
        className={`fixed inset-x-0 bottom-0 ${modal ? "z-[80]" : "z-40"} border-t border-line bg-cream-light/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!showBar}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1 text-[13px] leading-tight">
            <p className="font-semibold">{chosen ? chosen.label : "No size yet"}</p>
            <p className="text-black/60">{picks.length} of 3 scents</p>
          </div>
          <button type="button" onClick={addToCart} tabIndex={showBar ? 0 : -1} className={buttonClass("primary", "!h-12 shrink-0 px-5 text-[15px]")}>
            {cta}
          </button>
        </div>
      </div>
    </>
  );

  if (!modal) return body;
  // Rendered on <body>, so no parent layout (sticky or transformed columns) can sit above it.
  return createPortal(
    <div className="fixed inset-0 z-[70] flex bg-black/45 p-0 sm:p-4 lg:p-8" role="dialog" aria-modal="true" aria-labelledby="trio-title" onClick={onClose}>
      <div
        className="relative mx-auto flex h-full w-full max-w-[1200px] flex-col overflow-hidden bg-cream-light sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm hover:text-primary sm:right-4 sm:top-4">
          <Icon name="close" size={18} />
        </button>
        <div className="flex-1 overflow-y-auto px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-8 lg:pt-8">{body}</div>
      </div>
    </div>,
    document.body,
  );
}
