"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products, type Gender } from "@/data/products";
import { groups, applyFilters, type Picked } from "@/data/shopFilters";
import { shop } from "@/content/shop";
import ProductCard from "@/components/product/ProductCard";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

type Sort = (typeof shop.sorts)[number]["id"];

// Shop page: sort and the picked filters run across the top. Below, the filter sidebar
// (a slide-up panel on phones) and its divider start level with the first row of photos.
type Preset = "all" | Gender | "best" | "new";
const highlight = (p: Preset): p is "best" | "new" => p === "best" || p === "new";

export default function ShopView({ preset = "all" }: { preset?: Preset }) {
  const start: Picked = preset === "all" ? {} : highlight(preset) ? { pick: [preset] } : { for: [preset] };
  const [picked, setPicked] = useState<Picked>(start);
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(groups.map((g) => [g.id, g.open])));
  const [sort, setSort] = useState<Sort>("featured");
  const [panel, setPanel] = useState(false);

  const list = useMemo(() => {
    const out = applyFilters(products, picked);
    if (sort === "az") out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") out.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "best") out.sort((a, b) => Number(b.badge === "Best Seller") - Number(a.badge === "Best Seller"));
    return out;
  }, [picked, sort]);

  const toggle = (g: string, o: string) =>
    setPicked((x) => {
      const on = x[g] ?? [];
      return { ...x, [g]: on.includes(o) ? on.filter((y) => y !== o) : [...on, o] };
    });
  // On For Him / For Her the gender is the page itself, and on Best sellers / New in the
  // highlight is, so that filter group is hidden.
  const shown = preset === "all" ? groups : groups.filter((g) => g.id !== (highlight(preset) ? "pick" : "for"));
  const chips = shown.flatMap((g) => g.options.filter((o) => picked[g.id]?.includes(o.id)).map((o) => ({ g: g.id, o })));
  const clear = () => setPicked(start);
  const gender = picked.for?.length === 1 ? (picked.for[0] as Gender) : "all";
  const head = highlight(preset) ? shop[preset] : shop[gender];

  const filters = (
    <div className="divide-y divide-line">
      {shown.map((g) => (
        <fieldset key={g.id} className="py-5 first:pt-0">
          <legend className="contents">
            <button
              type="button"
              aria-expanded={open[g.id]}
              onClick={() => setOpen((x) => ({ ...x, [g.id]: !x[g.id] }))}
              className="flex w-full items-center justify-between font-heading text-[17px] font-medium tracking-[-0.03em]"
            >
              <span>
                {g.label}
                {picked[g.id]?.length ? <span className="ml-1.5 text-primary">({picked[g.id].length})</span> : null}
              </span>
              <Icon name={open[g.id] ? "minus" : "plus"} size={16} />
            </button>
          </legend>
          {open[g.id] && (
            <div className="mt-3.5 flex flex-wrap gap-2">
              {g.options.map((o) => {
                const on = picked[g.id]?.includes(o.id) ?? false;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(g.id, o.id)}
                    className={`h-9 rounded-full border px-3.5 text-[14px] font-medium transition-colors ${on ? "border-primary bg-primary text-secondary" : "border-line text-black hover:border-primary"}`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          )}
        </fieldset>
      ))}
    </div>
  );

  return (
    <section className="px-4 pb-16 pt-8 lg:px-8 lg:pb-28 lg:pt-12">
      <div className="mx-auto max-w-2xl text-center">
        <Heading as="h1" text={head.title} className="text-[2.4rem] sm:text-[48px] lg:text-[60px]" />
        <p className="mt-3 text-[15px] leading-relaxed text-black/70 lg:text-base">{head.text}</p>
        {preset !== "all" && (
          <Link href="/shop" className="mt-3 inline-block text-[14px] font-medium text-primary underline underline-offset-2">
            Shop all
          </Link>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 lg:mt-10">
        <button type="button" onClick={() => setPanel(true)} className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-medium lg:hidden">
          Filters{chips.length ? ` (${chips.length})` : ""}
        </button>
        <div className="hidden min-h-9 flex-wrap items-center gap-2 lg:flex">
          {chips.map(({ g, o }) => (
            <button key={g + o.id} type="button" onClick={() => toggle(g, o.id)} className="flex h-9 items-center gap-1.5 rounded-full bg-secondary px-3.5 text-[14px] font-medium hover:bg-primary hover:text-secondary" aria-label={`Remove ${o.label}`}>
              {o.label}
              <Icon name="close" size={14} />
            </button>
          ))}
          {chips.length > 0 && (
            <button type="button" onClick={clear} className="ml-1 text-[14px] font-medium text-primary underline underline-offset-2">
              Clear all
            </button>
          )}
        </div>
        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-[14px]">
          <span className="hidden text-black/60 sm:inline">Sort by</span>
          {/* The select sits invisibly over its own label, so the control is only as wide as the chosen option. */}
          <span className="group relative flex h-9 items-center gap-1 font-semibold has-[:focus-visible]:underline has-[:focus-visible]:underline-offset-4 hover:text-primary">
            {shop.sorts.find((s) => s.id === sort)?.label}
            <Icon name="chevronRight" size={16} className="rotate-90" />
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort by" className="absolute inset-0 cursor-pointer appearance-none opacity-0">
              {shop.sorts.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </span>
        </label>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[272px_minmax(0,1fr)]">
        <aside className="hidden border-r border-line pr-8 lg:block">
          <div className="pb-6">
            <p className="mb-5 font-heading text-[22px] font-medium leading-none tracking-[-0.04em]">Filters</p>
            {filters}
          </div>
        </aside>

        <div className="lg:pl-10">
          {list.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 lg:gap-y-10">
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
        <div role="dialog" aria-label="Filters" className={`absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-cream-light transition-transform duration-300 ${panel ? "translate-y-0" : "translate-y-full"}`}>
          <div className="flex items-center justify-between px-4 pb-4 pt-5">
            <p className="font-heading text-[22px] font-medium tracking-[-0.04em]">Filters</p>
            <div className="flex items-center gap-3">
              {chips.length > 0 && (
                <button type="button" onClick={clear} className="text-[14px] font-medium text-primary underline underline-offset-2">Clear all</button>
              )}
              <button type="button" onClick={() => setPanel(false)} aria-label="Close filters" className="p-2">
                <Icon name="close" size={22} />
              </button>
            </div>
          </div>
          <div className="overflow-y-auto px-4">{filters}</div>
          <div className="border-t border-line px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            <button type="button" onClick={() => setPanel(false)} className="h-12 w-full rounded-full bg-primary font-heading text-base font-medium tracking-[-0.04em] text-secondary">
              Show scents
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
