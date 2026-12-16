import { collectionBand } from "@/content/home";
import { bySlugs } from "@/data/products";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ProductCard from "@/components/product/ProductCard";

// Full-width photo with a heading, three framed product cards and a button on top.
export default function CollectionBand() {
  const items = bySlugs(collectionBand.productSlugs);
  return (
    <section className="px-4 lg:px-8">
      <div className="relative overflow-hidden rounded-xl py-14 lg:rounded-2xl lg:py-20">
        <ImagePlaceholder label={collectionBand.imageNote} tone="dark" labelPosition="top" className="absolute inset-0 h-full w-full" />
        <div className="relative">
          <Heading text={collectionBand.title} tone="cream" className="px-4 text-center text-[2rem] text-secondary sm:text-[40px] lg:text-[44px]" />
          {/* Three fixed cards, no slider. Phones show the first two side by side. */}
          <div className="mx-auto mt-10 grid max-w-[880px] grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-5 lg:mt-12">
            {items.slice(0, 3).map((p, n) => (
              <div key={p.slug} className={n === 2 ? "hidden sm:block" : ""}>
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
