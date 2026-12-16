"use client";

import { useEffect, useRef, useState } from "react";
import { showcase } from "@/content/home";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

// Dark band: four points around a shaped photo. The active point is bright, the rest dim.
// Hovering (or tapping) a point swaps the photo and morphs its shape. Cycles on its own until touched.
const shapes = [
  "50% 50% 46% 54% / 56% 44% 56% 44%",
  "34% 66% 63% 37% / 38% 34% 66% 62%",
  "62% 38% 36% 64% / 58% 40% 60% 42%",
  "44% 56% 58% 42% / 40% 46% 54% 60%",
];

type Item = (typeof showcase.items)[number];

function Point({ it, on, onPick }: { it: Item; on: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onMouseEnter={onPick}
      onFocus={onPick}
      onClick={onPick}
      aria-pressed={on}
      className={`flex flex-col items-center text-center text-secondary transition-opacity duration-500 ${on ? "opacity-100" : "opacity-45 hover:opacity-75"}`}
    >
      <Icon name={it.icon} size={40} />
      <h3 className="display mt-4 text-[26px] leading-[1.05] lg:text-[34px]">{it.title}</h3>
      <p className="mt-2 max-w-[18rem] text-sm leading-relaxed">{it.text}</p>
    </button>
  );
}

export default function Showcase() {
  const items = showcase.items;
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    const t = setInterval(() => {
      if (!touched.current) setActive((n) => (n + 1) % items.length);
    }, 4000);
    return () => clearInterval(t);
  }, [items.length]);

  const pick = (n: number) => {
    touched.current = true;
    setActive(n);
  };

  return (
    <section className="mb-16 px-4 lg:mb-28 lg:px-8">
      <div className="rounded-2xl bg-primary px-6 py-14 lg:rounded-[20px] lg:px-12 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)_minmax(0,1fr)] lg:gap-10">
          {/* Photo first on phones, centre column on desktop */}
          <div className="relative mx-auto aspect-square w-full max-w-[340px] lg:order-2 lg:max-w-[440px]">
            <div
              className="absolute inset-0 overflow-hidden transition-[border-radius] duration-700 ease-out"
              style={{ borderRadius: shapes[active % shapes.length] }}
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

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-16">
            <Point it={items[0]} on={active === 0} onPick={() => pick(0)} />
            <Point it={items[2]} on={active === 2} onPick={() => pick(2)} />
          </div>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-16">
            <Point it={items[1]} on={active === 1} onPick={() => pick(1)} />
            <Point it={items[3]} on={active === 3} onPick={() => pick(3)} />
          </div>
        </div>
      </div>
    </section>
  );
}
