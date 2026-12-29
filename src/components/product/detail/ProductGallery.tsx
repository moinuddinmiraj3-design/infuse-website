"use client";

import { useRef, useState } from "react";
import Picture from "@/components/ui/Picture";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// No src = photo not uploaded yet: a placeholder shows the label (size to export at) instead.
type Img = { src?: string; alt: string; label?: string };

// Product page gallery: one big square photo with round arrows, thumbnails underneath.
// Phones can also swipe the big photo.
export default function ProductGallery({ images }: { images: Img[] }) {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const thumbs = useRef<HTMLDivElement>(null);

  const show = (n: number) => {
    const next = (n + images.length) % images.length;
    setI(next);
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * next, behavior: "smooth" });
    // Keep the active thumbnail in view when the row scrolls.
    const row = thumbs.current;
    const t = row?.children[next] as HTMLElement | undefined;
    if (row && t && (t.offsetLeft < row.scrollLeft || t.offsetLeft + t.offsetWidth > row.scrollLeft + row.clientWidth)) {
      row.scrollTo({ left: t.offsetLeft, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div data-gallery-main className="relative overflow-hidden rounded-2xl bg-sand">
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
            <div key={img.src ?? n} className="w-full shrink-0 snap-start">
              {img.src ? (
                <Picture
                  src={img.src}
                  widths={[700, 1254]}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={img.alt}
                  eager={n === 0}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <ImagePlaceholder label={img.label} className="aspect-square w-full" />
              )}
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

      {/* One row of thumbnails that scrolls sideways when there are more than fit. */}
      <div ref={thumbs} className="no-scrollbar relative mt-3 flex snap-x gap-3 overflow-x-auto lg:gap-2.5">
        {images.map((img, n) => (
          <button
            key={img.src ?? n}
            type="button"
            onClick={() => show(n)}
            aria-label={`Show photo ${n + 1}`}
            aria-current={n === i}
            className={`w-[calc((100%-2.25rem)/4)] shrink-0 snap-start overflow-hidden rounded-lg border-2 transition-colors sm:w-[calc((100%-3rem)/5)] lg:w-[calc((100%-0.625rem*4)/5)] ${n === i ? "border-primary" : "border-transparent hover:border-line"}`}
          >
            {img.src ? (
              <Picture src={img.src} widths={[240]} sizes="120px" alt="" className="aspect-square w-full bg-sand object-cover" />
            ) : (
              <ImagePlaceholder className="aspect-square w-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
