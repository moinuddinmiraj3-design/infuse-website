"use client";

import { useState } from "react";
import { scentProfile } from "@/content/home";
import { products, formatPrice } from "@/data/products";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { useCart } from "@/components/cart/CartProvider";

const featured = scentProfile.featuredSlugs
  .map((s) => products.find((p) => p.slug === s))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-secondary/75">{label}</span>
        <span className="font-semibold">{value}/5</span>
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= value ? "bg-secondary" : "bg-secondary/20"}`} />
        ))}
      </div>
    </div>
  );
}

export default function ScentProfile() {
  const [active, setActive] = useState(0);
  const { add } = useCart();
  const p = featured[active];
  const L = scentProfile.labels;

  const layers = [
    { label: L.top, notes: p.notes.top },
    { label: L.heart, notes: p.notes.heart },
    { label: L.base, notes: p.notes.base },
  ];

  return (
    <section className="bg-primary py-16 text-secondary lg:py-24">
      <Container>
        <SectionHeading eyebrow={scentProfile.eyebrow} title={scentProfile.title} subtitle={scentProfile.subtitle} light />

        {/* Scent picker */}
        <div role="tablist" aria-label="Choose a scent" className="no-scrollbar -mx-4 mt-8 flex scroll-px-4 gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {featured.map((f, i) => (
            <button
              key={f.slug}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`h-10 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${i === active ? "bg-secondary text-primary" : "border border-secondary/30 text-secondary hover:border-secondary"}`}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ImagePlaceholder label={`${p.name} bottle image`} tone="dark" className="aspect-[4/3] w-full rounded-3xl lg:aspect-square" />

          <div className="flex flex-col">
            <h3 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">{p.name}</h3>
            <p className="mt-3 text-lg text-secondary/80">{p.tagline}</p>

            {/* Notes, shown as the order you smell them */}
            <ol className="mt-8 space-y-0">
              {layers.map((layer, i) => (
                <li key={layer.label} className="relative flex gap-4 pb-6 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-secondary/40 text-xs font-bold">
                      {i + 1}
                    </span>
                    {i < layers.length - 1 && <span className="mt-1 w-px flex-1 bg-secondary/25" />}
                  </div>
                  <div className="pt-0.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary/60">{layer.label}</p>
                    <p className="mt-1 font-heading text-xl">{layer.notes.join(", ")}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-6 border-t border-secondary/15 pt-8 sm:grid-cols-2">
              <Meter label={L.strength} value={p.strength} />
              <Meter label={L.longevity} value={p.longevity} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm text-secondary/75">{L.bestFor}:</span>
              {p.bestFor.map((b) => (
                <span key={b} className="rounded-full bg-secondary/10 px-3 py-1 text-sm font-medium">
                  {b}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={() => add(p)}
                className="inline-flex h-13 items-center justify-center rounded-full bg-secondary px-8 text-[15px] font-semibold text-primary hover:bg-sand"
              >
                Add to cart · {formatPrice(p.price)}
              </button>
              <Button href={`/products/${p.slug}`} variant="outline-light" size="lg">
                {L.cta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
