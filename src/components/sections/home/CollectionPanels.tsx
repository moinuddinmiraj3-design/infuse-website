"use client";

import { useState } from "react";
import Link from "next/link";
import { collections } from "@/content/home";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// Three panels side by side. The active one widens and shows its text and button.
// On phones they stack, each fully open.
export default function CollectionPanels() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-4 lg:px-8">
      <div className="flex flex-col gap-2 lg:h-[600px] lg:flex-row lg:gap-0 lg:overflow-hidden lg:rounded-2xl">
        {collections.items.map((c, i) => {
          const open = i === active;
          return (
            <div
              key={c.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`relative h-[440px] overflow-hidden rounded-xl lg:rounded-none transition-[flex-grow] duration-700 ease-out lg:h-auto lg:border-l lg:border-white/20 lg:first:border-l-0 ${open ? "lg:flex-[2.2]" : "lg:flex-1"}`}
            >
              <Link href={c.href} aria-label={c.title} className="absolute inset-0">
                <ImagePlaceholder label={c.imageNote} tone="dark" labelPosition="top" className="absolute inset-0 h-full w-full" />
              </Link>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center p-8 text-center lg:inset-y-0 lg:justify-center">
                <h3 className="display text-[40px] lg:text-[44px]">
                  <span className="text-secondary">{c.title}</span>
                </h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="mx-auto mt-5 max-w-sm text-sm text-secondary">{c.text}</p>
                    <Button href={c.href} variant="cream" className="pointer-events-auto mt-6">
                      {c.cta}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
