"use client";

import { useMemo, useState } from "react";
import { products, type Gender, type Mood } from "@/data/products";
import { shop } from "@/content/shop";
import ProductCard from "@/components/product/ProductCard";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

type For = "all" | Gender;
type Sort = (typeof shop.sorts)[number]["id"];

// Shop page: filters in a sticky sidebar on desktop (a slide-up panel on phones),
// sort on the right of the top bar, product grid in the brand's card style.
export default function ShopView({ preset = "all" }: { preset?: For }) {
  const [who, setWho] = useState<For>(preset);
  const [moods, setMoods] = useState<Mood[]>([]);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");
  const [panel, setPanel] = useState(false);

  const list = useMemo(() => {
    const out = products.filter(
      (p) => (who === "all" || p.for === who) && (moods.length === 0 || moods.includes(p.mood)) && (!inStock || p.inStock),
    );
    if (sort === "az") out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") out.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "best") out.sort((a, b) => Number(b.badge === "Best Seller") - Number(a.badge === "Best Seller"));
    return out;
  }, [who, moods, inStock, sort]);

  const toggleMood = (m: Mood) => setMoods((x) => (x.includes(m) ? x.filter((y) => y !== m) : [...x, m]));
  const active = (who !== preset ? 1 : 0) + moods.length + (inStock ? 1 : 0);
  const clear = () => {
    setWho(preset);
    setMoods([]);
    setInStock(false);
  };
  const head = shop[who];

  const chip = (on: boolean) =>
    `h-10 rounded-full border px-4 text-[14px] font-medium transition-colors ${on ? "border-primary bg-primary text-secondary" : "border-line bg-transparent text-black hover:border-primary"}`;

  const filters = (
    <div className="space-y-8">
      <fieldset>
        <legend className="font-heading text-[17px] font-medium tracking-[-0.03em]">Shop for</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["all", "men", "women"] as const).map((w) => (
            <button key={w} type="button" aria-pressed={who === w} onClick={() => setWho(w)} className={chip(who === w)}>
              {w === "all" ? "All" : w === "men" ? "Him" : "Her"}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-heading text-[17px] font-medium tracking-[-0.03em]">Mood</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {shop.moods.map((m) => (
            <button key={m.id} type="button" aria-pressed={moods.includes(m.id)} onClick={() => toggleMood(m.id)} className={chip(moods.includes(m.id))}>
              {m.label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-heading text-[17px] font-medium tracking-[-0.03em]">Availability</legend>
        <label className="mt-3 flex cursor-pointer items-center gap-3 text-[15px]">
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-5 w-5 accent-[#5B0301]" />
          In stock only
        </label>
      </fieldset>
      {active > 0 && (
        <button type="button" onClick={clear} className="text-[14px] font-medium text-primary underline underline-offset-2">
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <section className="px-4 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
      <div className="mx-auto max-w-2xl text-center">
        <Heading as="h1" text={head.title} className="text-[2.4rem] sm:text-[48px] lg:text-[60px]" />
        <p className="mt-3 text-[15px] leading-relaxed text-black/70 lg:text-base">{head.text}</p>
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-28">{filters}</div>
        </aside>

        <div>
          <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
            <button type="button" onClick={() => setPanel(true)} className="flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-medium lg:hidden">
              Filters{active > 0 ? ` (${active})` : ""}
            </button>
            <span className="hidden lg:block" />
            <label className="flex items-center gap-2 text-[14px]">
              <span className="hidden text-black/60 sm:inline">Sort by</span>
              <span className="relative">
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 appearance-none rounded-full border border-line bg-transparent pl-5 pr-11 text-[14px] font-medium outline-none hover:border-primary focus-visible:border-primary">
                  {shop.sorts.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                <Icon name="chevronRight" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90" />
              </span>
            </label>
          </div>

          {list.length ? (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 lg:gap-y-10">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-[15px] text-black/70">{shop.empty}</p>
              <button type="button" onClick={clear} className="mt-4 text-[14px] font-medium text-primary underline underline-offset-2">Clear filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Phones and tablets: filters slide up from the bottom */}
      <div className={`fixed inset-0 z-50 lg:hidden ${panel ? "" : "pointer-events-none"}`} aria-hidden={!panel}>
        <div onClick={() => setPanel(false)} className={`absolute inset-0 bg-black/40 transition-opacity ${panel ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-label="Filters" className={`absolute inset-x-0 bottom-0 rounded-t-2xl bg-cream-light px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 transition-transform duration-300 ${panel ? "translate-y-0" : "translate-y-full"}`}>
          <div className="mb-6 flex items-center justify-between">
            <p className="font-heading text-[22px] font-medium tracking-[-0.04em]">Filters</p>
            <button type="button" onClick={() => setPanel(false)} aria-label="Close filters" className="p-2">
              <Icon name="close" size={22} />
            </button>
          </div>
          {filters}
          <button type="button" onClick={() => setPanel(false)} className="mt-8 h-12 w-full rounded-full bg-primary font-heading text-base font-medium tracking-[-0.04em] text-secondary">
            Show scents
          </button>
        </div>
      </div>
    </section>
  );
}
