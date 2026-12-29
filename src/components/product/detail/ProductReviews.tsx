"use client";

import { useState } from "react";
import { productPage } from "@/content/product";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";

// One review at a time, large and centred, with round arrows below.
// Same reviews on every product page; reviews of the product being viewed come first.
// All reviews sit stacked in one grid cell, so the block is as tall as the longest review and
// the arrows never move. On change, the old review fades out while each line of the new one
// slides up from behind its own mask.
const Masked = ({ text, on }: { text: string; on: boolean }) => (
  <>
    {text.split(" ").map((w, k) => (
      <span key={k}>
        <span className="review-mask">
          <span className={on ? "review-rise" : ""}>{w}</span>
        </span>{" "}
      </span>
    ))}
  </>
);

// A combo passes its perfumes: reviews of the whole set come first, then reviews of any one of them.
export default function ProductReviews({ slug, slugs = [slug] }: { slug: string; slugs?: string[] }) {
  const { eyebrow, items: all } = productPage.reviews;
  const rank = (r: (typeof all)[number]) =>
    slugs.every((x) => r.products.includes(x as never)) ? 0 : slugs.some((x) => r.products.includes(x as never)) ? 1 : 2;
  const items = [...all].sort((a, b) => rank(a) - rank(b));
  const [i, setI] = useState(0);
  const [moved, setMoved] = useState(false);
  if (items.length === 0) return null;
  const go = (d: number) => {
    setMoved(true);
    setI((x) => (x + d + items.length) % items.length);
  };
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary transition-colors hover:bg-primary-dark";

  return (
    <section className="px-4 py-16 text-center lg:px-8 lg:py-28">
      <Eyebrow className="justify-center" icon={<Icon name="star" size={16} className="text-primary" />}>{eyebrow}</Eyebrow>
      <div className="mx-auto mt-8 grid max-w-4xl" aria-live="polite">
        {items.map((r, k) => {
          const on = k === i;
          return (
            <blockquote
              key={k}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 self-center transition-opacity ease-out ${on ? "opacity-100 duration-200" : "pointer-events-none opacity-0 duration-300"}`}
            >
              <p lang={r.lang} className="display text-[1.5rem] leading-[1.3] sm:text-[30px] lg:text-[36px]">
                {on && moved ? <Masked key={i} text={`“${r.quote}”`} on /> : `“${r.quote}”`}
              </p>
              <footer key={on ? i : undefined} className={`mt-8 ${on && moved ? "review-fade" : ""}`}>
                <p className="text-[15px] font-semibold">{r.name}, {r.city}</p>
                <p className="mt-1 text-sm text-black/60">Bought {r.bought}</p>
              </footer>
            </blockquote>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-3">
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
