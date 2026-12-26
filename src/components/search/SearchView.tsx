"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { products, type Product } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// Words people type for gender, matched to the product's "for" field.
const genderWords: Record<string, Product["for"]> = {
  men: "men", man: "men", him: "men", male: "men", boys: "men",
  women: "women", woman: "women", her: "women", female: "women", girls: "women", ladies: "women",
};

const haystack = (p: Product) =>
  [p.name, p.tagline, p.mood, p.profile, p.blurb, ...(p.noteList ?? []), ...p.bestFor, p.badge]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/\*\*/g, "");

// Every word must match, either the product text or a gender word.
const matches = (p: Product, q: string) =>
  q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => (genderWords[w] ? p.for === genderWords[w] : haystack(p).includes(w)));

// Suggestions come from the notes our scents actually have, most common first.
const topNotes = (() => {
  const count = new Map<string, number>();
  products.forEach((p) => p.noteList?.forEach((n) => count.set(n, (count.get(n) ?? 0) + 1)));
  return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([n]) => n);
})();
const suggestions = ["For him", "For her", ...topNotes];

export default function SearchView() {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const start = new URLSearchParams(location.search).get("q") ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the address bar after mount
    if (start) setQ(start);
    input.current?.focus();
  }, []);

  useEffect(() => {
    const url = new URL(location.href);
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    history.replaceState(history.state, "", url);
  }, [q]);

  const term = q.trim().replace(/^for /i, "");
  const list = useMemo(() => (term ? products.filter((p) => matches(p, term)) : []), [term]);

  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Search</span>
      </nav>

      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">Search</Eyebrow>
        <Heading as="h1" text="Find Your [Scent]" className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mx-auto mt-8 max-w-xl">
          <Icon name="search" size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-black/50" />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, note or occasion"
            aria-label="Search perfumes"
            className="h-14 w-full rounded-full border border-line bg-white [&::-webkit-search-cancel-button]:appearance-none pl-13 pr-12 text-[16px] outline-none transition-colors placeholder:text-black/40 focus:border-primary"
          />
          {q && (
            <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-black/60 hover:text-primary">
              <Icon name="close" size={18} />
            </button>
          )}
        </form>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQ(s)}
              className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${q.toLowerCase() === s.toLowerCase() ? "border-primary bg-primary text-secondary" : "border-line hover:border-black/50"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </header>

      {term ? (
        list.length ? (
          <>
            <p className="mb-6 text-[14px] text-black/60" aria-live="polite">
              Results for &ldquo;{q.trim()}&rdquo;
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-md py-16 text-center" aria-live="polite">
            <p className="font-heading text-[24px] font-medium tracking-[-0.04em]">Nothing for &ldquo;{q.trim()}&rdquo; yet</p>
            <p className="mt-2 text-[15px] leading-relaxed text-black/70">Try a note like {topNotes.slice(0, 2).join(" or ")}, or browse every scent.</p>
            <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-7 font-heading text-base font-medium tracking-[-0.04em] text-secondary hover:bg-primary-dark">
              Browse all perfumes
            </Link>
          </div>
        )
      ) : null}
    </article>
  );
}
