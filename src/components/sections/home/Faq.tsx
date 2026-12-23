"use client";

import { useState } from "react";
import { faq } from "@/content/home";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// FAQ above the footer: questions on the left, one tall photo on the right.
// One answer is open at a time; the first starts open.
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-4 pb-16 lg:px-8 lg:pb-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col justify-center lg:px-10 lg:py-12 xl:px-20">
          <Heading text={faq.title} className="text-center text-[2.4rem] sm:text-[48px] lg:text-[56px]" />

          <ul className="mt-6 lg:mt-8">
            {faq.items.map((it, n) => {
              const on = open === n;
              return (
                <li key={it.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : n)}
                    aria-expanded={on}
                    aria-controls={`faq-${n}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left outline-none focus-visible:underline"
                  >
                    <span className="display text-lg leading-snug sm:text-[22px]">{it.q}</span>
                    <Icon name={on ? "minus" : "plus"} size={22} className="shrink-0" />
                  </button>
                  <div
                    id={`faq-${n}`}
                    className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <p className="overflow-hidden pr-10 text-[15px] leading-relaxed text-black/75">
                      <span className="block max-w-xl pb-6">{it.a}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <img
          src="/images/faq-800.webp"
          srcSet={`/images/faq-800.webp 800w, /images/faq-1254.webp 1254w`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={faq.imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-xl bg-sand object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[720px] lg:rounded-2xl"
        />
      </div>
    </section>
  );
}
