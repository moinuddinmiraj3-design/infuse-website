import { collectionBand } from "@/content/home";
import { bySlugs } from "@/data/products";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/product/ProductCard";

// Full-width photo with a highlighted heading, framed product cards and a button on top.
export default function CollectionBand() {
  const items = bySlugs(collectionBand.productSlugs);
  return (
    <section className="px-4 lg:px-8">
      <div className="relative overflow-hidden rounded-xl py-14 lg:rounded-2xl lg:py-20">
        <ImagePlaceholder label={collectionBand.imageNote} tone="dark" labelPosition="top" className="absolute inset-0 h-full w-full" />
        <div className="relative">
          <Heading text={collectionBand.title} tone="cream" className="px-4 text-center text-[2rem] text-secondary sm:text-[40px] lg:text-[44px]" />
          <Carousel className="mx-auto mt-10 max-w-6xl" trackClassName="gap-3 px-4 scroll-px-4 lg:px-14 lg:scroll-px-14">
            {items.map((p) => (
              <div key={p.slug} className="w-[58%] shrink-0 snap-start sm:w-[36%] lg:w-[calc((100%-3*0.75rem)/4)]">
                <ProductCard product={p} boxed />
              </div>
            ))}
          </Carousel>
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
