"use client";

import { useEffect, useState } from "react";
import { showcase } from "@/content/home";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";
import { showcaseShapes } from "./showcaseShapes";

// Dark band: four points around a shaped photo. The active point is bright, the rest dim.
// It moves to the next point on its own every few seconds. Hovering or tapping a point jumps to it,
// hovering pauses the cycle, and it carries on from there once the pointer leaves.
const STEP = 4000;

type Item = (typeof showcase.items)[number];

function Point({ it, on, onPick }: { it: Item; on: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onMouseEnter={onPick}
      onFocus={onPick}
      onClick={onPick}
      aria-pressed={on}
      className={`flex flex-col items-center text-center text-secondary transition-opacity duration-500 ${on ? "opacity-100" : "opacity-40 hover:opacity-70"}`}
    >
      <Icon name={it.icon} size={44} />
      <h3 className="display mt-4 max-w-[12ch] text-[28px] leading-[1.02] lg:text-[36px]">{it.title}</h3>
      <p className="mt-3 max-w-[19rem] text-sm leading-relaxed lg:text-[15px]">{it.text}</p>
    </button>
  );
}

export default function Showcase() {
  const items = showcase.items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // A fresh timer after every change, so a picked point always gets its full turn.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((n) => (n + 1) % items.length), STEP);
    return () => clearTimeout(t);
  }, [active, paused, items.length]);

  const point = (n: number) => <Point it={items[n]} on={active === n} onPick={() => setActive(n)} />;

  return (
    <section className="mb-16 px-4 lg:mb-28 lg:px-8">
      <div className="rounded-2xl bg-primary px-6 py-14 lg:rounded-[20px] lg:px-12 lg:py-20">
        <h2 className="display mb-12 text-center text-xl text-secondary lg:mb-16 lg:text-2xl">{showcase.title}</h2>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)_minmax(0,1fr)] lg:gap-10">
          {/* Photo first on phones, centre column on desktop */}
          <div className="relative mx-auto aspect-square w-full max-w-[340px] lg:order-2 lg:max-w-[460px]">
            <div
              className="absolute inset-0 overflow-hidden transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ clipPath: showcaseShapes[active % showcaseShapes.length] }}
            >
              {items.map((it, n) => (
                <ImagePlaceholder
                  key={it.title}
                  label={it.imageNote}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${n === active ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>

          <div
            className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {point(0)}
            {point(1)}
          </div>
          <div
            className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {point(2)}
            {point(3)}
          </div>
        </div>
      </div>
    </section>
  );
}
