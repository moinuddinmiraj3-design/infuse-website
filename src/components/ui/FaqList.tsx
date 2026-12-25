"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

// Accordion for the FAQ page: one answer open at a time across all groups.
export default function FaqList({ groups }: { groups: { title: string; items: { q: string; a: string }[] }[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="mx-auto max-w-3xl space-y-12 lg:space-y-16">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="font-heading text-[24px] font-medium tracking-[-0.04em] sm:text-[28px]">{g.title}</h2>
          <ul className="mt-3 border-t border-line">
            {g.items.map((it) => {
              const on = open === it.q;
              const id = `faq-${it.q.replace(/\W+/g, "-").toLowerCase()}`;
              return (
                <li key={it.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : it.q)}
                    aria-expanded={on}
                    aria-controls={id}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left outline-none focus-visible:underline"
                  >
                    <span className="text-[16px] font-medium leading-snug sm:text-[18px]">{it.q}</span>
                    <Icon name={on ? "minus" : "plus"} size={20} className="shrink-0" />
                  </button>
                  <div id={id} className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden pr-10 text-[15px] leading-relaxed text-black/75">
                      <span className="block pb-5">{it.a}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
