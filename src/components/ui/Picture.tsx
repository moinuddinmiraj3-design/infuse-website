// Responsive photo: AVIF first (best quality per KB), WebP as fallback.
// Files live in /public as `${src}-${width}.avif` and `${src}-${width}.webp`.
// Pass `mobile` to serve a different photo below 1024px (e.g. tall crop for phones).
type Set = { src: string; widths: number[] };

const list = (s: Set, ext: string) => s.widths.map((w) => `${s.src}-${w}.${ext} ${w}w`).join(", ");

export default function Picture({
  src,
  widths,
  mobile,
  sizes,
  alt,
  className = "",
  eager = false,
}: Set & { mobile?: Set; sizes: string; alt: string; className?: string; eager?: boolean }) {
  const desktop = { src, widths };
  const fallback = mobile ?? desktop;
  const media = mobile ? "(min-width: 1024px)" : undefined;
  return (
    <picture className="contents">
      <source media={media} type="image/avif" srcSet={list(desktop, "avif")} sizes={sizes} />
      <source media={media} type="image/webp" srcSet={list(desktop, "webp")} sizes={sizes} />
      {mobile && <source type="image/avif" srcSet={list(mobile, "avif")} sizes="100vw" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${fallback.src}-${fallback.widths[0]}.webp`}
        srcSet={list(fallback, "webp")}
        sizes={mobile ? "100vw" : sizes}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
