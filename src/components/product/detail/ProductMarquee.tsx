import type { Product } from "@/data/products";

// Big scrolling line of the scent's main notes, between the photos and the reviews.
export default function ProductMarquee({ product }: { product: Product }) {
  const words = product.noteList ?? [product.name];
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {words.map((w) => (
        <span key={w} className="flex items-center whitespace-nowrap">
          <span className="display text-[3.5rem] leading-none sm:text-[88px] lg:text-[120px]">{w}</span>
          <span className="mx-6 h-3 w-3 rounded-full bg-primary sm:mx-10 sm:h-4 sm:w-4" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label={`${product.name} notes`} className="overflow-hidden border-y border-line py-12 lg:py-20">
      <div className="flex w-max animate-marquee [animation-duration:60s]">
        {group(false)}
        {group(true)}
        {group(true)}
        {group(true)}
      </div>
    </section>
  );
}
