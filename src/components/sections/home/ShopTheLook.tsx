"use client";

import { useRef, useState } from "react";
import { shopTheLook } from "@/content/home";
import { bySlugs } from "@/data/products";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowButton } from "@/components/ui/Carousel";
import ProductCard from "@/components/product/ProductCard";

// Photo with clickable dots on the left; heading, one product at a time and a short text on the right.
export default function ShopTheLook() {
  const items = bySlugs(shopTheLook.productSlugs);
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const show = (n: number) => {
    const next = (n + items.length) % items.length;
    setI(next);
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * next, behavior: "smooth" });
  };

  return (
    <section className="pb-16 lg:pb-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 px-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:px-8">
        <div className="relative">
          <ImagePlaceholder
            label={shopTheLook.imageNote}
            className="aspect-[4/5] w-full rounded-xl lg:aspect-[5/6] lg:rounded-2xl"
          />
          {shopTheLook.hotspots.map((h, n) => (
            <button
              key={n}
              onClick={() => show(n)}
              aria-label={`Show ${items[n]?.name ?? "product"}`}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream-light/50"
            >
              <span
                className={`h-3 w-3 rounded-full transition-colors ${n === i ? "bg-primary" : "bg-cream-light"}`}
              />
            </button>
          ))}
        </div>

        {/* On desktop this column is pinned to the photo's height: title at the top edge,
            text at the bottom edge, and the product card scales to fit between them. */}
        <div className="relative">
          <div className="flex flex-col items-center text-center lg:absolute lg:inset-0 lg:justify-between">
            <Heading
              text={shopTheLook.title}
              className="text-[2rem] sm:text-[40px] lg:-mt-1.5 lg:text-[44px]"
            />
            <div className="mt-10 flex w-full items-center justify-center gap-4 lg:my-8 lg:min-h-0 lg:flex-1">
              <ArrowButton
                dir="prev"
                onClick={() => show(i - 1)}
                className="shrink-0"
              />
              <div
                ref={track}
                className="no-scrollbar flex w-full min-w-0 max-w-[360px] snap-x snap-mandatory overflow-x-hidden lg:aspect-[5/7] lg:h-full lg:w-auto lg:max-w-full"
              >
                {items.map((p) => (
                  <div key={p.slug} className="w-full shrink-0 snap-start px-2">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
              <ArrowButton
                dir="next"
                onClick={() => show(i + 1)}
                className="shrink-0"
              />
            </div>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-black/80 lg:mt-0">
              {shopTheLook.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
