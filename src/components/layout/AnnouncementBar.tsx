import { announcement } from "@/content/home";

export default function AnnouncementBar() {
  // Doubled so the marquee loops seamlessly.
  const loop = [...announcement, ...announcement];
  return (
    <div className="overflow-hidden bg-primary text-secondary">
      <div className="flex w-max animate-marquee gap-12 py-2.5 text-xs font-medium tracking-wide">
        {loop.map((msg, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap" aria-hidden={i >= announcement.length}>
            {msg}
            <span className="text-secondary/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
