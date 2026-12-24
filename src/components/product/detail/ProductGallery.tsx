"use client";

import { useRef, useState } from "react";
import Picture from "@/components/ui/Picture";
import Icon from "@/components/ui/Icon";

type Img = { src: string; alt: string };

// Product page gallery: one big square photo with round arrows, thumbnails underneath.
// Phones can also swipe the big photo.
export default function ProductGallery({ images }: { images: Img[] }) {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const show = (n: number) => {
    const next = (n + images.length) % images.length;
    setI(next);
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * next, behavior: "smooth" });
  };

  // On desktop the gallery is capped by the screen height, so the big photo and the
  // thumbnails always fit on the first screen together (photo + one row of 5 thumbs ≈ 1.2 × width).
  return (
    <div className="lg:w-[min(52vw,max(440px,calc((100svh-140px)/1.2)))]">
      <div className="relative overflow-hidden rounded-2xl bg-sand">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            const n = Math.round(el.scrollLeft / el.clientWidth);
            if (n !== i) setI(n);
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {images.map((img, n) => (
            <div key={img.src} className="w-full shrink-0 snap-start">
              <Picture
                src={img.src}
                widths={[700, 1254]}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={img.alt}
                eager={n === 0}
                className="aspect-square w-full object-cover"
              />
            </div>
          ))}
        </div>
        {(["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => show(dir === "prev" ? i - 1 : i + 1)}
            aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream-light/90 text-primary shadow-sm transition-colors hover:bg-primary hover:text-secondary md:flex ${dir === "prev" ? "left-5" : "right-5"}`}
          >
            <Icon name={dir === "prev" ? "arrowLeft" : "arrow"} size={18} />
          </button>
        ))}
        <span className="absolute bottom-4 right-4 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white md:hidden">
          {i + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5 lg:gap-2.5">
        {images.map((img, n) => (
          <button
            key={img.src}
            type="button"
            onClick={() => show(n)}
            aria-label={`Show photo ${n + 1}`}
            aria-current={n === i}
            className={`overflow-hidden rounded-lg border-2 transition-colors ${n === i ? "border-primary" : "border-transparent hover:border-line"}`}
          >
            <Picture
              src={img.src}
              widths={[240]}
              sizes="120px"
              alt=""
              className="aspect-square w-full bg-sand object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
