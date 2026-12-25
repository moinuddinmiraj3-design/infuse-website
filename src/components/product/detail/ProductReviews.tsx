"use client";

import { useState } from "react";
import { productPage } from "@/content/product";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";

// One review at a time, large and centred, with round arrows below.
// Same reviews on every product page; reviews of the product being viewed come first.
export default function ProductReviews({ slug }: { slug: string }) {
  const { eyebrow, items: all } = productPage.reviews;
  const items = [...all.filter((r) => r.products.includes(slug)), ...all.filter((r) => !r.products.includes(slug))];
  const [i, setI] = useState(0);
  if (items.length === 0) return null;
  const r = items[i];
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary transition-colors hover:bg-primary-dark";

  return (
    <section className="px-4 py-16 text-center lg:px-8 lg:py-28">
      <Eyebrow className="justify-center" icon={<Icon name="star" size={16} className="text-primary" />}>{eyebrow}</Eyebrow>
      <blockquote className="mx-auto mt-8 flex min-h-[19rem] max-w-4xl flex-col justify-center sm:min-h-[17rem]" aria-live="polite">
        <p lang={r.lang} className="display text-[1.5rem] leading-[1.3] sm:text-[30px] lg:text-[36px]">“{r.quote}”</p>
        <footer className="mt-8">
          <p className="text-[15px] font-semibold">{r.name}, {r.city}</p>
          <p className="mt-1 text-sm text-black/60">Bought {r.bought}</p>
        </footer>
      </blockquote>
      <div className="mt-10 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrow}>
          <Icon name="arrowLeft" size={18} />
        </button>
        <span className="w-16 text-sm tabular-nums text-black/60">{i + 1} / {items.length}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrow}>
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </section>
  );
}
