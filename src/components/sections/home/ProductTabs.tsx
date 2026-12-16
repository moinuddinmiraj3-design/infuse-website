"use client";

import { useState } from "react";
import { productTabs } from "@/content/home";
import { bestSellers, newIn, products } from "@/data/products";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/product/ProductCard";

// Each tab shows its own picks first, then the rest of the range, so the row is always full.
const withRest = (first: typeof products) => [...first, ...products.filter((p) => !first.includes(p))];
const lists = { best: withRest(bestSellers), new: withRest(newIn) } as const;
type TabId = keyof typeof lists;

export const slideClass = "w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc((100%-3*0.75rem)/4)] xl:w-[calc((100%-4*0.75rem)/5)]";

export default function ProductTabs() {
  const [tab, setTab] = useState<TabId>("best");

  return (
    <section className="py-16 lg:py-24">
      <div className="flex flex-col items-center px-4 text-center">
        <Eyebrow icon={<Icon name="bottle" size={16} className="text-primary" />}>{productTabs.eyebrow}</Eyebrow>
        <Heading text={productTabs.title} className="mt-4 text-[2rem] sm:text-[40px] lg:text-[44px]" />
        <div role="tablist" aria-label="Product groups" className="mt-6 flex gap-5">
          {productTabs.tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id as TabId)}
                className={`border-b pb-1.5 pt-1 text-xs font-medium uppercase tracking-[0.02em] ${active ? "border-black text-black" : "border-transparent text-black/60 hover:text-black"}`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <Carousel key={tab} className="mt-10" trackClassName="gap-3 px-4 scroll-px-4 lg:px-8 lg:scroll-px-8">
        {lists[tab].map((p) => (
          <div key={p.slug} className={slideClass}>
            <ProductCard product={p} />
          </div>
        ))}
      </Carousel>
    </section>
  );
}
