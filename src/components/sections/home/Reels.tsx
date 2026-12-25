"use client";

import Link from "next/link";
import { reels } from "@/content/home";
import { products, formatPrice } from "@/data/products";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Carousel from "@/components/ui/Carousel";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";

export default function Reels() {
  const { add } = useCart();

  return (
    <section className="py-16 lg:py-28">
      <div className="flex flex-col items-center px-4 text-center">
        <Eyebrow
          icon={
            <span className="flex -space-x-1.5">
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className="h-5 w-5 rounded-full border-2 border-cream-light bg-sand" />
              ))}
            </span>
          }
        >
          {reels.eyebrow}
        </Eyebrow>
        <Heading text={reels.title} className="mt-3 text-[2rem] sm:text-[40px] lg:text-[44px]" />
      </div>

      <Carousel className="mt-12" trackClassName="gap-3 px-4 scroll-px-4 lg:px-8 lg:scroll-px-8">
        {reels.items.map((r) => {
          const p = products.find((x) => x.slug === r.productSlug);
          if (!p) return null;
          return (
            <div key={r.id} className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-3*0.75rem)/4)]">
              <div className="relative overflow-hidden rounded-t-xl">
                <ImagePlaceholder label={"Reel video\n9:16 · 1080 × 1920 px · MP4"} tone="dark" className="aspect-[9/16] w-full" />
                <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[13px] font-medium text-secondary">
                  <span>{r.handle}</span>
                  <span className="flex gap-2">
                    <Icon name="play" size={16} />
                  </span>
                </div>
              </div>
              {/* Product attached to the reel */}
              <div className="flex items-center gap-3 rounded-b-xl bg-sand/60 p-2.5">
                <ImagePlaceholder className="h-14 w-12 shrink-0 rounded-md" />
                <Link href={`/products/${p.slug}`} className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-tight">{p.name}</p>
                  <p className="text-sm">{formatPrice(p.price)}</p>
                </Link>
                <button
                  onClick={() => add(p)}
                  className="h-9 shrink-0 rounded-full bg-primary px-4 font-heading text-sm font-medium tracking-[-0.03em] text-secondary hover:bg-primary-dark"
                >
                  Quick Add
                </button>
              </div>
            </div>
          );
        })}
      </Carousel>
    </section>
  );
}
