"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/home";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

// Full-width slideshow: big highlighted headline centred near the bottom, one button,
// arrows and a 1 / 3 counter. Auto-advances unless the visitor interacts.
export default function Hero() {
  const slides = hero.slides;
  const [i, setI] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) setI((n) => (n + 1) % slides.length);
    }, 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const go = (d: number) => {
    paused.current = true;
    setI((n) => (n + d + slides.length) % slides.length);
  };

  return (
    <section className="px-4 lg:px-8" aria-roledescription="carousel" aria-label="Featured">
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden rounded-2xl lg:rounded-[20px] lg:h-[calc(100svh-110px)] lg:min-h-[640px]">
        {slides.map((s, n) => {
          // The first slide's title is the page's main heading (one h1 for search engines).
          const Title = n === 0 ? "h1" : "h2";
          return (
          <div
            key={n}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} / ${slides.length}`}
            aria-hidden={n !== i}
            className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <ImagePlaceholder label={s.imageNote} tone="dark" labelPosition="top" className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-16 flex flex-col items-center px-4 text-center sm:bottom-20">
              <Eyebrow light className="mb-3">{s.eyebrow}</Eyebrow>
              <Title className="display text-balance max-w-[22ch] text-[clamp(1.6rem,7.8vw,1.9rem)] leading-[1.06] sm:text-[60px] sm:max-w-[22ch] lg:max-w-[24ch] lg:text-[76px]">
                {/* "\n" in a title forces the line break; every hook is written to sit on two lines */}
                {s.title.split("\n").map((line, k) => (
                  <span key={k} className="block text-secondary">
                    {line}
                  </span>
                ))}
              </Title>
              <Button href={s.cta.href} variant="cream" className="mt-8">
                {s.cta.label}
              </Button>
            </div>
          </div>
          );
        })}

        <div className="absolute bottom-5 right-5 flex items-center gap-3 text-secondary">
          <button onClick={() => go(-1)} aria-label="Previous slide" className="p-1 hover:opacity-70">
            <Icon name="arrowLeft" size={18} />
          </button>
          <span className="text-[13px] font-medium tabular-nums">
            {i + 1} / {slides.length}
          </span>
          <button onClick={() => go(1)} aria-label="Next slide" className="p-1 hover:opacity-70">
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
