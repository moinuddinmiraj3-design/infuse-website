// Stand-in for an image that hasn't been added yet.
// Swap for next/image once the real photo is in /public.
export default function ImagePlaceholder({
  label,
  className = "",
  tone = "sand",
  labelPosition = "center",
}: {
  label?: string;
  className?: string;
  tone?: "sand" | "dark";
  /** Where the hint sits; use "top" when text or buttons cover the middle. */
  labelPosition?: "center" | "top";
}) {
  const toneClass =
    tone === "dark" ? "bg-primary-dark text-secondary/50" : "bg-sand text-primary/45";
  return (
    <div
      role="img"
      aria-label={label ?? "Image coming soon"}
      className={`${/\babsolute\b/.test(className) ? "" : "relative"} flex justify-center overflow-hidden ${labelPosition === "top" ? "items-start pt-5" : "items-center"} ${toneClass} ${className}`}
    >
      <div className={`flex items-center gap-2 px-4 text-center ${labelPosition === "top" ? "flex-row" : "flex-col"}`}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.8" />
          <path d="M3 17l5-4.5 4 3.5 3-2.5 6 5" />
        </svg>
        {label && <span className="max-w-[18rem] whitespace-pre-line text-[11px] font-medium leading-snug">{label}</span>}
      </div>
    </div>
  );
}
