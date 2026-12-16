"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// Horizontal scroller with square arrow buttons, Teddy-style.
// Children are the slides; give each slide its own width class.
export function ArrowButton({
  dir,
  onClick,
  disabled,
  className = "",
}: {
  dir: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={`flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-secondary transition-opacity hover:bg-primary-dark disabled:opacity-0 ${className}`}
    >
      <Icon name={dir === "prev" ? "arrowLeft" : "arrow"} size={18} />
    </button>
  );
}

export default function Carousel({
  children,
  className = "",
  trackClassName = "",
  arrows = "sides",
}: {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
  arrows?: "sides" | "none";
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (d: 1 | -1) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <div className={`relative ${className}`}>
      <div
        ref={track}
        className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto ${trackClassName}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {children}
      </div>
      {arrows === "sides" && (
        <>
          <ArrowButton dir="prev" onClick={() => go(-1)} disabled={edge.start} className="absolute left-4 top-[40%] z-10 hidden -translate-y-1/2 md:flex" />
          <ArrowButton dir="next" onClick={() => go(1)} disabled={edge.end} className="absolute right-4 top-[40%] z-10 hidden -translate-y-1/2 md:flex" />
        </>
      )}
    </div>
  );
}
