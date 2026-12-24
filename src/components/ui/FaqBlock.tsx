"use client";

import { useState } from "react";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// FAQ layout shared by the home page and product pages: questions on the left, one tall photo on the right.
// One answer is open at a time; the first starts open.
export default function FaqBlock({
  title,
  items,
  image,
  id = "faq",
}: {
  title: string;
  items: { q: string; a: string }[];
  image: React.ReactNode;
  id?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-4 pb-16 lg:px-8 lg:pb-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col justify-center lg:px-10 lg:py-12 xl:px-20">
          <Heading text={title} className="text-center text-[2.4rem] sm:text-[48px] lg:text-[56px]" />

          <ul className="mt-6 lg:mt-8">
            {items.map((it, n) => {
              const on = open === n;
              return (
                <li key={it.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : n)}
                    aria-expanded={on}
                    aria-controls={`${id}-${n}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left outline-none focus-visible:underline"
                  >
                    <span className="display text-lg leading-snug sm:text-[22px]">{it.q}</span>
                    <Icon name={on ? "minus" : "plus"} size={22} className="shrink-0" />
                  </button>
                  <div
                    id={`${id}-${n}`}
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

        {image}
      </div>
    </section>
  );
}
