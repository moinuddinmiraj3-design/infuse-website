"use client";

import { useEffect, useRef } from "react";

// Desktop: the buy box sits vertically centred on the big product photo, whatever its height,
// so the first view feels balanced. It keeps the photo's height as its own minimum and
// stays sticky as the page scrolls.
export default function AlignToGallery({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    const photo = el?.parentElement?.querySelector<HTMLElement>("[data-gallery-main]");
    if (!el || !photo) return;
    const sync = () => el.style.setProperty("--photo-h", `${photo.offsetHeight}px`);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(photo);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="lg:sticky lg:top-24 lg:flex lg:min-h-[var(--photo-h)] lg:flex-col lg:justify-center lg:self-start">
      {children}
    </div>
  );
}
