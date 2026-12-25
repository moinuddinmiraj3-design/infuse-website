import type { Product } from "@/data/products";

// Big scrolling line of the scent's main notes, between the photos and the reviews.
export default function ProductMarquee({ product }: { product: Product }) {
  const words = product.noteList ?? [product.name];
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {words.map((w) => (
        <span key={w} className="flex items-center whitespace-nowrap">
          <span className="display text-[2.5rem] leading-none text-primary sm:text-[60px] lg:text-[80px]">{w}</span>
          <span className="mx-5 h-2 w-2 rounded-full bg-black sm:mx-9 sm:h-3 sm:w-3" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label={`${product.name} notes`} className="overflow-hidden border-y border-line py-10 lg:py-16">
      <div className="flex w-max animate-marquee [animation-duration:60s]">
        {group(false)}
        {group(true)}
        {group(true)}
        {group(true)}
      </div>
    </section>
  );
}
