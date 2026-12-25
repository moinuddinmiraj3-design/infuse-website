"use client";

import { useEffect, useRef, useState } from "react";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// FAQ layout shared by the home page and product pages: questions on the left, one tall photo on the right.
// One answer is open at a time; the first starts open.
// Desktop: the photo has one fixed height, the height of the questions column with the first
// answer open. It is worked out on load and when the window width changes, never when an answer
// opens or closes, so the accordion has no effect on the photo at all.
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
  const grid = useRef<HTMLDivElement>(null);
  const col = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = col.current;
    const g = grid.current;
    if (!c || !g) return;
    const measure = () => {
      const answers = [...c.querySelectorAll<HTMLElement>("[data-answer]")];
      const shown = answers.reduce((n, x) => n + x.clientHeight, 0);
      const first = answers[0]?.scrollHeight ?? 0;
      g.style.setProperty("--faq-h", `${Math.round(c.offsetHeight - shown + first)}px`);
    };
    measure();
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measure();
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section className="px-4 pb-16 lg:px-8 lg:pb-28">
      <div ref={grid} className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-2 lg:gap-8">
        <div ref={col} className="flex flex-col lg:px-10 lg:pt-12 xl:px-20">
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
                    <p data-answer className="overflow-hidden pr-10 text-[15px] leading-relaxed text-black/75">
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
