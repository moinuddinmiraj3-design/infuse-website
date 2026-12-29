"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatPrice, hasFreeDelivery, priceOf, trioOffer } from "@/data/products";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { buttonClass } from "@/components/ui/Button";

export default function CartDrawer() {
  const { items, isOpen, close, setQty, subtotal, count } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      <aside
        role="dialog"
        aria-label="Your cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-light transition-[transform,box-shadow] duration-300 ${isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none"}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-xl font-medium text-primary">Your cart ({count})</h2>
          <button onClick={close} aria-label="Close cart" className="p-2 text-black hover:text-primary">
            <Icon name="close" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Icon name="bag" size={40} className="text-primary/40" />
            <p className="text-muted">Your cart is empty. Let&apos;s fix that.</p>
            <Link href="/shop" onClick={close} className={buttonClass("primary")}>
              Shop perfumes
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {items.map(({ key, product, size, qty }) => (
                <li key={key} className="flex gap-4 py-4">
                  {product.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`${product.image}-640.webp`} alt="" width={80} height={96} className="h-24 w-20 shrink-0 rounded-lg bg-sand object-cover" />
                  ) : (
                    <ImagePlaceholder className="h-24 w-20 shrink-0 rounded-lg" />
                  )}
                  <div className="flex flex-1 flex-col">
                    <p className="font-heading text-lg leading-tight text-primary">{product.name}</p>
                    {product.items && <p className="text-[13px] leading-snug text-black/60">{product.tagline}</p>}
                    <p className="text-sm text-muted">
                      {size && <span>{size} · </span>}
                      {formatPrice(priceOf(product, size))}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          aria-label={`Remove one ${product.name}`}
                          onClick={() => setQty(key, qty - 1)}
                          className="p-2 text-primary"
                        >
                          <Icon name="minus" size={16} />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                        <button
                          aria-label={`Add one ${product.name}`}
                          onClick={() => setQty(key, qty + 1)}
                          className="p-2 text-primary"
                        >
                          <Icon name="plus" size={16} />
                        </button>
                      </div>
                      <button onClick={() => setQty(key, 0)} className="text-xs text-muted underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 py-5">
              <div className="mb-1 flex justify-between text-base">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal || null)}</span>
              </div>
              <p className="mb-4 text-xs text-muted">
                {items.some((i) => hasFreeDelivery(i.product, i.size))
                  ? trioOffer.freeDelivery === "all"
                    ? "Free delivery with your 15 ml Trio. Cash on delivery."
                    : "Free delivery inside Dhaka Metro with your 15 ml Trio, ৳140 outside. Cash on delivery."
                  : "Delivery: ৳80 inside Dhaka Metro, ৳140 outside Dhaka Metro. Cash on delivery."}
              </p>
              <Link href="/checkout" onClick={close} className={buttonClass("primary", "w-full")}>
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
