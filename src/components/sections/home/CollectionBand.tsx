import { collectionBand } from "@/content/home";
import { bySlugs } from "@/data/products";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import ProductCard from "@/components/product/ProductCard";

// Full-width photo with a heading, three framed product cards and a button on top.
export default function CollectionBand() {
  const items = bySlugs(collectionBand.productSlugs);
  return (
    <section className="px-4 lg:px-8">
      <div className="relative overflow-hidden rounded-xl py-14 lg:rounded-2xl lg:py-20">
        {/* Separate photos for desktop (wide) and phone (tall). */}
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="/images/trio-desktop-1280.webp 1280w, /images/trio-desktop-1945.webp 1945w"
            sizes="100vw"
          />
          <img
            src="/images/trio-mobile-720.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full bg-primary-dark object-cover object-center"
          />
        </picture>
        <div className="relative">
          <Heading text={collectionBand.title} tone="cream" className="px-4 text-center text-[2rem] text-secondary sm:text-[40px] lg:text-[44px]" />
          {/* The trio: three fixed cards, no slider. Phones show two side by side and the third centred below. */}
          <div className="mx-auto mt-10 grid max-w-[880px] grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-5 lg:mt-12">
            {items.slice(0, 3).map((p, n) => (
              <div key={p.slug} className={n === 2 ? "col-span-2 mx-auto w-[calc(50%-6px)] sm:col-span-1 sm:w-auto" : ""}>
                <ProductCard product={p} boxed />
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href={collectionBand.cta.href} variant="cream">
              {collectionBand.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
