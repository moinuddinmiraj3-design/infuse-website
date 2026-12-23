"use client";

import { useRef, useState } from "react";
import { shopTheLook } from "@/content/home";
import { bySlugs } from "@/data/products";
import Heading from "@/components/ui/Heading";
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
          {/* Same 5:6 frame on every screen so the dots stay on the bottles. */}
          <img
            src="/images/shop-the-look-700.webp"
            srcSet="/images/shop-the-look-700.webp 700w, /images/shop-the-look-1145.webp 1145w"
            sizes="(min-width: 1024px) 52vw, 100vw"
            alt={shopTheLook.imageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[5/6] w-full rounded-xl bg-sand object-cover lg:rounded-2xl"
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

        {/* Right column: title, card and text grouped tightly and centred on the photo,
            with a fixed-size card so nothing grows past the photo. */}
        <div>
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Heading
              text={shopTheLook.title}
              className="mx-auto max-w-[520px] text-[2rem] sm:text-[40px] lg:text-[40px] xl:text-[44px]"
            />
            <div className="mt-10 flex w-full max-w-[560px] items-center justify-between gap-4 lg:mt-10">
              <ArrowButton
                dir="prev"
                onClick={() => show(i - 1)}
                className="shrink-0"
              />
              <div
                ref={track}
                className="no-scrollbar flex w-full min-w-0 max-w-[300px] snap-x snap-mandatory overflow-x-hidden lg:w-[clamp(200px,20vw,320px)] lg:max-w-none"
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
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-black/80 lg:mt-5">
              {(items[i]?.blurb ?? shopTheLook.text).split("**").map((part, n) =>
                n % 2 ? (
                  <strong key={n} className="font-semibold text-primary">
                    {part}
                  </strong>
                ) : (
                  part
                ),
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
