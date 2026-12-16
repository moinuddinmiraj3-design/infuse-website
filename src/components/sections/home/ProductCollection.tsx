"use client";

import { useState } from "react";
import { collection } from "@/content/home";
import { bestSellers, forHer, forHim } from "@/data/products";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/product/ProductCard";

const lists = { best: bestSellers, him: forHim, her: forHer } as const;
type TabId = keyof typeof lists;

export default function ProductCollection() {
  const [tab, setTab] = useState<TabId>("best");
  const items = lists[tab].slice(0, 8);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading eyebrow={collection.eyebrow} title={collection.title} subtitle={collection.subtitle} />

        <div role="tablist" aria-label="Product groups" className="no-scrollbar mt-8 flex gap-2 overflow-x-auto">
          {collection.tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id as TabId)}
                className={`h-10 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${active ? "bg-primary text-secondary" : "border border-line text-primary hover:border-primary"}`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href={collection.viewAll.href} variant="outline" size="lg">
            {collection.viewAll.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
