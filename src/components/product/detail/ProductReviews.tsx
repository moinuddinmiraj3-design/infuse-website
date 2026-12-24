"use client";

import { useState } from "react";
import { productPage } from "@/content/product";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";

// One review at a time, large and centred, with round arrows below.
export default function ProductReviews() {
  const { eyebrow, items } = productPage.reviews;
  const [i, setI] = useState(0);
  const r = items[i];
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary transition-colors hover:bg-primary-dark";

  return (
    <section className="px-4 py-16 text-center lg:px-8 lg:py-28">
      <Eyebrow className="justify-center" icon={<Icon name="star" size={16} className="text-primary" />}>{eyebrow}</Eyebrow>
      <blockquote className="mx-auto mt-8 max-w-4xl" aria-live="polite">
        <p className="display text-[1.75rem] leading-[1.15] sm:text-[40px] lg:text-[48px]">“{r.quote}”</p>
        <footer className="mt-8">
          <p className="text-[15px] font-semibold">{r.name}</p>
          <p className="mt-1 text-sm text-black/60">{r.note}</p>
        </footer>
      </blockquote>
      <div className="mt-10 flex justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrow}>
          <Icon name="arrowLeft" size={18} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrow}>
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </section>
  );
}
