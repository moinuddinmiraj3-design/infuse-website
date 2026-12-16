"use client";

import { useRef } from "react";
import Link from "next/link";
import { reels } from "@/content/home";
import { products, formatPrice } from "@/data/products";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";

export default function Reels() {
  const track = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <SectionHeading
          eyebrow={reels.eyebrow}
          title={reels.title}
          subtitle={reels.subtitle}
          action={
            <div className="hidden gap-2 md:flex">
              <button onClick={() => scroll(-1)} aria-label="Previous videos" className="rounded-full border border-line p-3 text-primary hover:border-primary">
                <Icon name="chevronLeft" size={20} />
              </button>
              <button onClick={() => scroll(1)} aria-label="Next videos" className="rounded-full border border-line p-3 text-primary hover:border-primary">
                <Icon name="chevronRight" size={20} />
              </button>
            </div>
          }
        />
      </Container>

      <div
        ref={track}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:gap-4 sm:scroll-px-6 sm:px-6 lg:px-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))] lg:scroll-px-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))]"
      >
        {reels.items.map((r) => {
          const p = products.find((x) => x.slug === r.productSlug);
          if (!p) return null;
          return (
            <div key={r.id} className="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[calc((min(100vw,1320px)_-_5rem_-_3rem)/4)]">
              <div className="relative overflow-hidden rounded-2xl">
                <ImagePlaceholder label="Reel video (9:16)" tone="dark" labelPosition="top" className="aspect-[9/16] w-full" />
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-secondary/90 text-primary">
                  <Icon name="play" size={22} />
                </span>
                {/* Product attached to the reel */}
                <div className="absolute inset-x-2 bottom-2 flex items-center gap-3 rounded-xl bg-cream-light/95 p-2 pr-2.5">
                  <ImagePlaceholder className="h-12 w-10 shrink-0 rounded-lg" />
                  <Link href={`/products/${p.slug}`} className="min-w-0 flex-1">
                    <p className="truncate font-heading text-[15px] text-primary">{p.name}</p>
                    <p className="text-xs font-semibold text-black">{formatPrice(p.price)}</p>
                  </Link>
                  <button
                    onClick={() => add(p)}
                    aria-label={`Add ${p.name} to cart`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-secondary"
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
